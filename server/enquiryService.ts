import { createHash, randomBytes } from 'node:crypto'
import {
  ENQUIRY_LIMITS,
  buildAcceptedRecord,
  enquiryPayloadSchema,
  renderEnquiryEmail,
  type AcceptedEnquiryRecord,
  type EnquirySubmissionType,
} from '../shared/enquiry.ts'

export type DeliveryChannel = 'email' | 'webhook' | 'database'

export interface EnquiryConfig {
  resendApiKey?: string
  fromEmail?: string
  toEmail?: string
  feedbackToEmail?: string
  webhookUrl?: string
  webhookSecret?: string
  allowedOrigins: string[]
  rateLimitMax: number
  rateLimitWindowMs: number
}

export interface EnquiryPersistenceAdapter {
  saveEnquiry: (record: AcceptedEnquiryRecord) => Promise<void>
}

export interface EnquiryHttpRequest {
  method?: string
  contentType?: string
  origin?: string
  host?: string
  clientIp?: string
  rawBody?: string
  parsedBody?: unknown
}

export interface EnquiryHttpResponse {
  status: number
  headers?: Record<string, string>
  body: Record<string, unknown>
}

const RATE_LIMIT_MAX_BUCKETS = 5000
const PROVIDER_TIMEOUT_MS = 8000
const IP_SALT = randomBytes(16).toString('hex')

interface RateBucket {
  hits: number[]
}

const buckets = new Map<string, RateBucket>()

export function resetRateLimiterForTests() {
  buckets.clear()
}

export function loadEnquiryConfig(env: NodeJS.ProcessEnv = process.env): EnquiryConfig {
  const maxParsed = Number.parseInt(env.ENQUIRY_RATE_LIMIT_MAX ?? '5', 10)
  const windowParsed = Number.parseInt(env.ENQUIRY_RATE_LIMIT_WINDOW_MS ?? String(15 * 60 * 1000), 10)
  const webhookRaw = env.ENQUIRY_WEBHOOK_URL?.trim() || undefined
  const webhookUrl = webhookRaw && webhookRaw.startsWith('https://') ? webhookRaw : undefined

  const allowedOrigins = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map(origin => origin.trim().replace(/\/$/, ''))
    .filter(Boolean)

  return {
    resendApiKey: env.RESEND_API_KEY?.trim() || undefined,
    fromEmail: env.ENQUIRY_FROM_EMAIL?.trim() || undefined,
    toEmail: env.ENQUIRY_TO_EMAIL?.trim() || undefined,
    feedbackToEmail: env.ENQUIRY_FEEDBACK_TO_EMAIL?.trim() || undefined,
    webhookUrl,
    webhookSecret: env.ENQUIRY_WEBHOOK_SECRET?.trim() || undefined,
    allowedOrigins,
    rateLimitMax: Number.isFinite(maxParsed) && maxParsed > 0 ? Math.min(maxParsed, 100) : 5,
    rateLimitWindowMs: Number.isFinite(windowParsed) && windowParsed >= 1000 ? windowParsed : 15 * 60 * 1000,
  }
}

export function hasConfiguredChannel(
  config: EnquiryConfig,
  persistence?: EnquiryPersistenceAdapter,
): boolean {
  const hasEmail = Boolean(config.resendApiKey && config.fromEmail && config.toEmail)
  const hasWebhook = Boolean(config.webhookUrl)
  const hasDatabase = Boolean(persistence)
  return hasEmail || hasWebhook || hasDatabase
}

export function getEnquiryStatusResponse(
  config: EnquiryConfig,
  persistence?: EnquiryPersistenceAdapter,
): EnquiryHttpResponse {
  return {
    status: 200,
    headers: { 'Cache-Control': 'no-store' },
    body: {
      configured: hasConfiguredChannel(config, persistence),
    },
  }
}

function hashIp(ip: string): string {
  return createHash('sha256').update(`${IP_SALT}:${ip}`).digest('hex').slice(0, 24)
}

function checkRateLimit(
  ip: string,
  max: number,
  windowMs: number,
  nowMs: number,
): { allowed: boolean; retryAfterSec: number } {
  const key = hashIp(ip)
  if (buckets.size >= RATE_LIMIT_MAX_BUCKETS && !buckets.has(key)) {
    const oldestKey = buckets.keys().next().value
    if (oldestKey) buckets.delete(oldestKey)
  }

  const cutoff = nowMs - windowMs
  const current = (buckets.get(key)?.hits ?? []).filter(ts => ts > cutoff)

  if (current.length >= max) {
    const oldestActive = current[0] ?? nowMs
    const retryAfterSec = Math.max(1, Math.ceil((oldestActive + windowMs - nowMs) / 1000))
    buckets.set(key, { hits: current })
    return { allowed: false, retryAfterSec }
  }

  current.push(nowMs)
  buckets.set(key, { hits: current })
  return { allowed: true, retryAfterSec: 0 }
}

export function isAllowedOrigin(
  origin: string | undefined,
  host: string | undefined,
  allowedOrigins: string[],
): boolean {
  if (!origin) return true
  const normalized = origin.trim().replace(/\/$/, '')
  let parsed: URL
  try {
    parsed = new URL(normalized)
  } catch {
    return false
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false
  if (host && parsed.host.toLowerCase() === host.toLowerCase()) return true
  return allowedOrigins.some(allowed => allowed.toLowerCase() === normalized.toLowerCase())
}

function generateReferenceId(now: Date): string {
  const y = now.getUTCFullYear()
  const m = String(now.getUTCMonth() + 1).padStart(2, '0')
  const d = String(now.getUTCDate()).padStart(2, '0')
  const suffix = randomBytes(3).toString('hex').toUpperCase()
  return `SKN-${y}${m}${d}-${suffix}`
}

async function deliverViaResend(
  config: EnquiryConfig,
  record: AcceptedEnquiryRecord,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  if (!config.resendApiKey || !config.fromEmail || !config.toEmail) return false
  const recipient =
    record.submissionType === 'feedback' && config.feedbackToEmail
      ? config.feedbackToEmail
      : config.toEmail
  const email = renderEnquiryEmail(record)

  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: [recipient],
      subject: email.subject,
      text: email.text,
      html: email.html,
      ...(record.email ? { reply_to: record.email } : {}),
    }),
    signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
  })

  if (!response.ok) {
    console.warn('Enquiry email provider rejected request', {
      provider: 'resend',
      status: response.status,
      referenceId: record.referenceId,
    })
    throw new Error(`EMAIL_PROVIDER_${response.status}`)
  }

  return true
}

async function deliverViaWebhook(
  config: EnquiryConfig,
  record: AcceptedEnquiryRecord,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  if (!config.webhookUrl) return false
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (config.webhookSecret) {
    headers['X-Sukoon-Webhook-Secret'] = config.webhookSecret
  }

  const response = await fetchImpl(config.webhookUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
  })

  if (!response.ok) {
    console.warn('Enquiry webhook rejected request', {
      provider: 'webhook',
      status: response.status,
      referenceId: record.referenceId,
    })
    throw new Error(`WEBHOOK_${response.status}`)
  }

  return true
}

export async function handleEnquirySubmission(
  request: EnquiryHttpRequest,
  options: {
    config?: EnquiryConfig
    persistence?: EnquiryPersistenceAdapter
    fetchImpl?: typeof fetch
    forceType?: EnquirySubmissionType
    now?: Date
  } = {},
): Promise<EnquiryHttpResponse> {
  const config = options.config ?? loadEnquiryConfig()
  const fetchImpl = options.fetchImpl ?? fetch
  const now = options.now ?? new Date()

  if ((request.method ?? 'POST').toUpperCase() !== 'POST') {
    return {
      status: 405,
      headers: { Allow: 'POST' },
      body: { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' },
    }
  }

  if (!isAllowedOrigin(request.origin, request.host, config.allowedOrigins)) {
    return {
      status: 403,
      body: { ok: false, code: 'FORBIDDEN_ORIGIN', message: 'Cross-origin requests are not allowed.' },
    }
  }

  const contentType = (request.contentType ?? '').toLowerCase()
  if (!contentType.includes('application/json')) {
    return {
      status: 415,
      body: { ok: false, code: 'UNSUPPORTED_MEDIA_TYPE', message: 'Content-Type must be application/json.' },
    }
  }

  if (request.rawBody !== undefined && Buffer.byteLength(request.rawBody, 'utf8') > ENQUIRY_LIMITS.maxBodyBytes) {
    return {
      status: 413,
      body: { ok: false, code: 'PAYLOAD_TOO_LARGE', message: 'Submission exceeds the maximum allowed size.' },
    }
  }

  const rate = checkRateLimit(
    request.clientIp || 'unknown',
    config.rateLimitMax,
    config.rateLimitWindowMs,
    now.getTime(),
  )
  if (!rate.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSec) },
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many submissions received. Please wait a few minutes before trying again.',
        retryAfterSec: rate.retryAfterSec,
      },
    }
  }

  let body: unknown = request.parsedBody
  if (body === undefined) {
    try {
      body = request.rawBody ? JSON.parse(request.rawBody) : null
    } catch {
      return {
        status: 400,
        body: { ok: false, code: 'INVALID_JSON', message: 'Request body must be valid JSON.' },
      }
    }
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      status: 400,
      body: { ok: false, code: 'INVALID_JSON', message: 'Request body must be a JSON object.' },
    }
  }

  const candidate = options.forceType
    ? { ...(body as Record<string, unknown>), submissionType: options.forceType }
    : body

  const parsed = enquiryPayloadSchema.safeParse(candidate)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : 'form'
      if (!fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please check the highlighted fields and try again.',
        fieldErrors,
      },
    }
  }

  // Honeypot anti-spam protection — never deliver, never fake success.
  if (parsed.data.website.length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Unable to process this submission.',
      },
    }
  }

  if (!hasConfiguredChannel(config, options.persistence)) {
    return {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
      body: {
        ok: false,
        code: 'SERVICE_UNCONFIGURED',
        message:
          'Online message delivery is not yet active. Your message was not sent — please reach us on Instagram or visit a Sukoon café directly.',
      },
    }
  }

  const record = buildAcceptedRecord(parsed.data, generateReferenceId(now), now)
  const completed: DeliveryChannel[] = []

  try {
    if (options.persistence) {
      await options.persistence.saveEnquiry(record)
      completed.push('database')
    }
    if (config.resendApiKey && config.fromEmail && config.toEmail) {
      await deliverViaResend(config, record, fetchImpl)
      completed.push('email')
    }
    if (config.webhookUrl) {
      await deliverViaWebhook(config, record, fetchImpl)
      completed.push('webhook')
    }
  } catch {
    // If durable storage succeeded even though a notification failed, return honest 201 with database channel.
    if (completed.length === 0) {
      return {
        status: 502,
        headers: { 'Cache-Control': 'no-store' },
        body: {
          ok: false,
          code: 'DELIVERY_FAILED',
          message:
            'We could not deliver your message right now. Please try again shortly or reach us on Instagram.',
        },
      }
    }
  }

  return {
    status: 201,
    headers: { 'Cache-Control': 'no-store' },
    body: {
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.receivedAtIso,
      submissionType: record.submissionType,
      delivery: completed,
    },
  }
}

import type { IncomingMessage, ServerResponse } from 'node:http'
import { ENQUIRY_LIMITS, type EnquirySubmissionType } from '../shared/enquiry.ts'
import {
  getEnquiryStatusResponse,
  handleEnquirySubmission,
  loadEnquiryConfig,
} from '../server/enquiryService.ts'

async function readRawBody(req: IncomingMessage, maxBytes: number): Promise<{ raw: string; tooLarge: boolean }> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let total = 0
    let tooLarge = false
    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
      total += buf.length
      if (total > maxBytes) {
        tooLarge = true
        chunks.length = 0
        return
      }
      chunks.push(buf)
    })
    req.on('end', () => resolve({ raw: Buffer.concat(chunks).toString('utf8'), tooLarge }))
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', 'no-store')
  if (headers) {
    for (const [k, v] of Object.entries(headers)) res.setHeader(k, v)
  }
  res.end(JSON.stringify(body))
}

export async function runVercelEnquiryHandler(
  req: IncomingMessage,
  res: ServerResponse,
  forceType?: EnquirySubmissionType,
) {
  const config = loadEnquiryConfig()
  const method = (req.method ?? 'GET').toUpperCase()

  if (method === 'GET' && !forceType) {
    const status = getEnquiryStatusResponse(config)
    return sendJson(res, status.status, status.body, status.headers)
  }

  if (method !== 'POST') {
    return sendJson(
      res,
      405,
      { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' },
      { Allow: forceType ? 'POST' : 'GET, POST' },
    )
  }

  const forwarded = req.headers['x-forwarded-for']
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ||
    req.socket?.remoteAddress ||
    'unknown'

  let rawBody = ''
  try {
    const read = await readRawBody(req, ENQUIRY_LIMITS.maxBodyBytes)
    if (read.tooLarge) {
      return sendJson(res, 413, {
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Submission exceeds the maximum allowed size.',
      })
    }
    rawBody = read.raw
  } catch {
    return sendJson(res, 400, { ok: false, code: 'INVALID_JSON', message: 'Could not read request body.' })
  }

  const result = await handleEnquirySubmission(
    {
      method,
      contentType: typeof req.headers['content-type'] === 'string' ? req.headers['content-type'] : undefined,
      origin: typeof req.headers.origin === 'string' ? req.headers.origin : undefined,
      host: typeof req.headers.host === 'string' ? req.headers.host : undefined,
      clientIp,
      rawBody,
    },
    { config, forceType },
  )

  return sendJson(res, result.status, result.body, result.headers)
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  return runVercelEnquiryHandler(req, res)
}

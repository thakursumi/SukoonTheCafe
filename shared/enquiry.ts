import { z } from 'zod'

/**
 * Shared server-only enquiry & feedback schema and formatting helpers.
 * NOTE: Keep this module out of client `src/` imports so `zod` stays out of `dist/assets/`.
 */

export const ENQUIRY_OUTLET_SLUGS = ['general', 'kanker', 'raipur', 'bhilai', 'jagdalpur'] as const
export type EnquiryOutletSlug = (typeof ENQUIRY_OUTLET_SLUGS)[number]

/**
 * Only business-approved enquiry categories are enabled.
 * Future categories (corporate orders, events, partnerships, franchise) remain disabled
 * until explicitly confirmed by the business owner.
 */
export const ENQUIRY_CATEGORIES = ['general', 'menu', 'outlet', 'feedback', 'other'] as const
export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number]

export const ENQUIRY_SUBMISSION_TYPES = ['enquiry', 'feedback'] as const
export type EnquirySubmissionType = (typeof ENQUIRY_SUBMISSION_TYPES)[number]

export const ENQUIRY_LIMITS = {
  maxBodyBytes: 16_384,
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  phoneMax: 24,
  enquiryMessageMin: 10,
  feedbackMessageMin: 5,
  messageMax: 2000,
  honeypotMax: 200,
} as const

export const OUTLET_LABELS: Record<EnquiryOutletSlug, string> = {
  general: 'General (No specific outlet)',
  kanker: 'Sukoon The Cafe — Kanker',
  raipur: 'Sukoon The Cafe — Raipur',
  bhilai: 'Sukoon The Cafe — Bhilai',
  jagdalpur: 'Sukoon The Cafe — Jagdalpur',
}

export const CATEGORY_LABELS: Record<EnquiryCategory, string> = {
  general: 'General enquiry',
  menu: 'Menu information',
  outlet: 'Outlet information',
  feedback: 'Customer feedback',
  other: 'Other',
}

const PHONE_ALLOWED = /^\+?[0-9\s().-]+$/

function isValidOptionalPhone(value: string): boolean {
  if (!value) return true
  if (!PHONE_ALLOWED.test(value)) return false
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export const enquiryPayloadSchema = z
  .object({
    submissionType: z.enum(ENQUIRY_SUBMISSION_TYPES).default('enquiry'),
    name: z.string().trim().max(ENQUIRY_LIMITS.nameMax).optional().default(''),
    email: z.string().trim().toLowerCase().max(ENQUIRY_LIMITS.emailMax).optional().default(''),
    phone: z.string().trim().max(ENQUIRY_LIMITS.phoneMax).optional().default(''),
    outletSlug: z.enum(ENQUIRY_OUTLET_SLUGS).default('general'),
    category: z.enum(ENQUIRY_CATEGORIES).default('general'),
    rating: z.number().int().min(1).max(5).optional(),
    message: z.string().trim().max(ENQUIRY_LIMITS.messageMax),
    /** Anti-spam honeypot field — must remain empty. */
    website: z.string().trim().max(ENQUIRY_LIMITS.honeypotMax).optional().default(''),
  })
  .superRefine((data, ctx) => {
    if (data.submissionType === 'enquiry') {
      if (data.name.length < ENQUIRY_LIMITS.nameMin) {
        ctx.addIssue({
          code: 'custom',
          path: ['name'],
          message: `Please enter your name (at least ${ENQUIRY_LIMITS.nameMin} characters).`,
        })
      }
      if (!data.email || !z.email().safeParse(data.email).success) {
        ctx.addIssue({
          code: 'custom',
          path: ['email'],
          message: 'Please enter a valid email address.',
        })
      }
      if (data.message.length < ENQUIRY_LIMITS.enquiryMessageMin) {
        ctx.addIssue({
          code: 'custom',
          path: ['message'],
          message: `Please write at least ${ENQUIRY_LIMITS.enquiryMessageMin} characters.`,
        })
      }
    } else {
      if (data.name && data.name.length < ENQUIRY_LIMITS.nameMin) {
        ctx.addIssue({
          code: 'custom',
          path: ['name'],
          message: `If provided, name must be at least ${ENQUIRY_LIMITS.nameMin} characters.`,
        })
      }
      if (data.email && !z.email().safeParse(data.email).success) {
        ctx.addIssue({
          code: 'custom',
          path: ['email'],
          message: 'Please enter a valid email address or leave this blank.',
        })
      }
      if (data.rating === undefined) {
        ctx.addIssue({
          code: 'custom',
          path: ['rating'],
          message: 'Please select an experience rating from 1 to 5.',
        })
      }
      if (data.message.length < ENQUIRY_LIMITS.feedbackMessageMin) {
        ctx.addIssue({
          code: 'custom',
          path: ['message'],
          message: `Please share at least ${ENQUIRY_LIMITS.feedbackMessageMin} characters of feedback.`,
        })
      }
    }

    if (data.phone && !isValidOptionalPhone(data.phone)) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Please enter a valid phone number (7–15 digits) or leave this blank.',
      })
    }
  })

export type EnquiryPayload = z.infer<typeof enquiryPayloadSchema>

export interface AcceptedEnquiryRecord {
  referenceId: string
  receivedAtIso: string
  receivedAtIst: string
  submissionType: EnquirySubmissionType
  name: string | null
  email: string | null
  phone: string | null
  outletSlug: EnquiryOutletSlug
  outletLabel: string
  category: EnquiryCategory
  categoryLabel: string
  rating: number | null
  message: string
}

export function stripCrlf(value: string): string {
  return value.replace(/[\r\n\u2028\u2029]+/g, ' ').trim()
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function formatIstTimestamp(date: Date): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
      hour12: true,
    }).format(date) + ' IST'
  )
}

export function buildAcceptedRecord(
  data: EnquiryPayload,
  referenceId: string,
  now: Date = new Date(),
): AcceptedEnquiryRecord {
  const category: EnquiryCategory = data.submissionType === 'feedback' ? 'feedback' : data.category
  return {
    referenceId,
    receivedAtIso: now.toISOString(),
    receivedAtIst: formatIstTimestamp(now),
    submissionType: data.submissionType,
    name: data.name ? stripCrlf(data.name) : null,
    email: data.email ? stripCrlf(data.email) : null,
    phone: data.phone ? stripCrlf(data.phone) : null,
    outletSlug: data.outletSlug,
    outletLabel: OUTLET_LABELS[data.outletSlug],
    category,
    categoryLabel: CATEGORY_LABELS[category],
    rating: data.submissionType === 'feedback' ? (data.rating ?? null) : null,
    message: data.message,
  }
}

export function renderEnquiryEmail(record: AcceptedEnquiryRecord): {
  subject: string
  text: string
  html: string
} {
  const kindLabel = record.submissionType === 'feedback' ? 'Customer Feedback' : 'Website Enquiry'
  const subject = stripCrlf(
    `[Sukoon ${kindLabel}] ${record.outletSlug === 'general' ? 'General' : record.outletSlug.toUpperCase()} — ${record.categoryLabel} (${record.referenceId})`,
  )

  const lines = [
    `${kindLabel} — Sukoon The Cafe`,
    `Reference ID: ${record.referenceId}`,
    `Received: ${record.receivedAtIst} (${record.receivedAtIso})`,
    `Outlet: ${record.outletLabel}`,
    `Category: ${record.categoryLabel}`,
    record.rating !== null ? `Experience Rating: ${record.rating} / 5` : null,
    `Customer Name: ${record.name ?? 'Not provided'}`,
    `Email: ${record.email ?? 'Not provided'}`,
    `Phone: ${record.phone ?? 'Not provided'}`,
    '',
    'Message:',
    record.message,
    '',
    record.submissionType === 'feedback'
      ? 'Privacy note: Private customer feedback. Do not publish publicly without customer permission.'
      : 'Note: Submitted via the Sukoon The Cafe contact page.',
  ].filter((line): line is string => line !== null)

  const rows: Array<[string, string]> = [
    ['Reference ID', record.referenceId],
    ['Received', record.receivedAtIst],
    ['Outlet', record.outletLabel],
    ['Category', record.categoryLabel],
  ]
  if (record.rating !== null) rows.push(['Experience Rating', `${record.rating} / 5`])
  rows.push(['Name', record.name ?? 'Not provided'])
  rows.push(['Email', record.email ?? 'Not provided'])
  rows.push(['Phone', record.phone ?? 'Not provided'])

  const tableRowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e4ceac;color:#594235;font-weight:600;width:160px;">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #e4ceac;color:#2b1a12;">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4e4ca;font-family:Arial,Helvetica,sans-serif;color:#2b1a12;">
    <div style="max-width:600px;margin:0 auto;background:#faf2e4;border:1px solid #d6b07a;padding:24px;">
      <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7e4f33;font-weight:700;">Sukoon The Cafe</p>
      <h1 style="margin:0 0 18px;font-size:24px;font-weight:400;color:#2b1a12;">${escapeHtml(kindLabel)}</h1>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;font-size:14px;">
        ${tableRowsHtml}
      </table>
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7e4f33;font-weight:700;">Message</p>
      <div style="margin:0 0 18px;padding:14px;background:#f4e4ca;border-left:3px solid #a67350;white-space:pre-wrap;font-size:14px;line-height:1.55;color:#2b1a12;">${escapeHtml(record.message)}</div>
      <p style="margin:0;font-size:12px;color:#6e5343;">${
        record.submissionType === 'feedback'
          ? 'Private customer feedback — do not publish publicly without customer permission.'
          : 'Submitted through the Sukoon The Cafe contact page.'
      }</p>
    </div>
  </body>
</html>`

  return { subject, text: lines.join('\n'), html }
}

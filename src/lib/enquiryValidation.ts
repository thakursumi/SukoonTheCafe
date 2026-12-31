/**
 * Lightweight zero-dependency client-side validation mirroring `shared/enquiry.ts`.
 * Keeping Zod strictly server-side prevents Zod from entering the client bundle.
 */

export type ClientSubmissionType = 'enquiry' | 'feedback'
export type ClientOutletSlug = 'general' | 'kanker' | 'raipur' | 'bhilai' | 'jagdalpur'
export type ClientEnquiryCategory = 'general' | 'menu' | 'outlet' | 'feedback' | 'other'

export const CLIENT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  phoneMax: 24,
  enquiryMessageMin: 10,
  feedbackMessageMin: 5,
  messageMax: 2000,
} as const

export const CLIENT_CATEGORY_OPTIONS: readonly { value: ClientEnquiryCategory; label: string }[] = [
  { value: 'general', label: 'General enquiry' },
  { value: 'menu', label: 'Menu information' },
  { value: 'outlet', label: 'Outlet information' },
  { value: 'feedback', label: 'Customer feedback' },
  { value: 'other', label: 'Other' },
]

export const RATING_LABELS: Record<number, string> = {
  1: 'Needs care',
  2: 'Below expectations',
  3: 'Good',
  4: 'Very good',
  5: 'Wonderful',
}

export interface ContactFormValues {
  submissionType: ClientSubmissionType
  name: string
  email: string
  phone: string
  outletSlug: ClientOutletSlug
  category: ClientEnquiryCategory
  rating: number | null
  message: string
  /** Anti-spam honeypot field — must remain empty. */
  website: string
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_ALLOWED = /^\+?[0-9\s().-]+$/

export function isValidOutletSlug(value: string | null): value is ClientOutletSlug {
  return (
    value === 'general' ||
    value === 'kanker' ||
    value === 'raipur' ||
    value === 'bhilai' ||
    value === 'jagdalpur'
  )
}

export function validateContactForm(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const message = values.message.trim()

  if (values.submissionType === 'enquiry') {
    if (name.length < CLIENT_LIMITS.nameMin) {
      errors.name = `Please enter your name (at least ${CLIENT_LIMITS.nameMin} characters).`
    } else if (name.length > CLIENT_LIMITS.nameMax) {
      errors.name = `Name must be ${CLIENT_LIMITS.nameMax} characters or fewer.`
    }

    if (!email || email.length > CLIENT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
      errors.email = 'Please enter a valid email address.'
    }

    if (message.length < CLIENT_LIMITS.enquiryMessageMin) {
      errors.message = `Please write at least ${CLIENT_LIMITS.enquiryMessageMin} characters.`
    } else if (message.length > CLIENT_LIMITS.messageMax) {
      errors.message = `Message must be ${CLIENT_LIMITS.messageMax} characters or fewer.`
    }
  } else {
    if (name && (name.length < CLIENT_LIMITS.nameMin || name.length > CLIENT_LIMITS.nameMax)) {
      errors.name = `If provided, name must be ${CLIENT_LIMITS.nameMin}–${CLIENT_LIMITS.nameMax} characters.`
    }
    if (email && (email.length > CLIENT_LIMITS.emailMax || !EMAIL_PATTERN.test(email))) {
      errors.email = 'Please enter a valid email address or leave this blank.'
    }
    if (values.rating === null || values.rating < 1 || values.rating > 5) {
      errors.rating = 'Please select an experience rating from 1 to 5.'
    }
    if (message.length < CLIENT_LIMITS.feedbackMessageMin) {
      errors.message = `Please share at least ${CLIENT_LIMITS.feedbackMessageMin} characters of feedback.`
    } else if (message.length > CLIENT_LIMITS.messageMax) {
      errors.message = `Feedback must be ${CLIENT_LIMITS.messageMax} characters or fewer.`
    }
  }

  if (phone) {
    const digits = phone.replace(/\D/g, '')
    if (!PHONE_ALLOWED.test(phone) || digits.length < 7 || digits.length > 15 || phone.length > CLIENT_LIMITS.phoneMax) {
      errors.phone = 'Please enter a valid phone number (7–15 digits) or leave this blank.'
    }
  }

  return errors
}

export function isEnquiryStatusCheckEnabled(): boolean {
  if (import.meta.env.VITE_ENABLE_ENQUIRY_API === 'true') return true
  if (import.meta.env.VITE_ENABLE_API === 'true') return true
  if (typeof document === 'undefined') return false
  return document.querySelector('meta[name="sukoon-content-api"]')?.getAttribute('content') === 'enabled'
}

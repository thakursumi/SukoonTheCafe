import type { OutletSlug } from './outlets'

export type ReviewSource = 'google' | 'instagram' | 'direct' | 'other'

/**
 * Schema for genuine, owner-verified customer reviews with explicit publication consent.
 * Never populate with fictional names, quotes, ratings, or counts.
 */
export interface CustomerReview {
  id: string
  reviewerName: string
  content: string
  rating: 1 | 2 | 3 | 4 | 5
  source: ReviewSource
  sourceUrl?: string
  /** ISO date string, e.g. "2026-11-12" */
  reviewDate: string
  outletSlug: OutletSlug | 'general'
  permissionGranted: boolean
  verified: boolean
}

export type GoogleReviewIntegrationStatus = 'not-configured' | 'authorized'

/**
 * Live Google Places review fetching is not authorized/configured in this repository.
 * Public pages link directly to verified Google Maps place pages instead of scraping.
 */
export const GOOGLE_REVIEW_INTEGRATION_STATUS: GoogleReviewIntegrationStatus = 'not-configured'

/**
 * Intentionally empty until verified, permission-granted customer reviews are provided by ownership.
 */
export const VERIFIED_REVIEWS: readonly CustomerReview[] = []

export function getPublishableReviews(outletSlug?: OutletSlug): CustomerReview[] {
  return VERIFIED_REVIEWS.filter(review => {
    if (!review.verified || !review.permissionGranted) return false
    if (!outletSlug) return true
    return review.outletSlug === outletSlug || review.outletSlug === 'general'
  })
}

export function formatReviewDate(isoDate: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
  }).format(parsed)
}

export const REVIEW_SOURCE_LABELS: Record<ReviewSource, string> = {
  google: 'Google Review',
  instagram: 'Instagram',
  direct: 'Verified Guest Note',
  other: 'Verified Source',
}

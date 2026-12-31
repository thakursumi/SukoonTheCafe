import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOutletBySlug, type OutletSlug } from '../../data/outlets'
import {
  REVIEW_SOURCE_LABELS,
  formatReviewDate,
  getPublishableReviews,
} from '../../data/reviews'
import { getScrollBehavior } from '../../lib/motion'
import { ExternalLink } from '../ui/TextLink'

/**
 * Ready-to-publish editorial testimonial carousel backed strictly by `VERIFIED_REVIEWS`.
 * Renders `null` whenever no verified, permission-granted reviews exist so zero fake
 * testimonials, ratings, or counts ever appear publicly.
 */
export function TestimonialSection({
  outletSlug,
  heading = 'Kind words from our tables',
}: {
  outletSlug?: OutletSlug
  heading?: string
}) {
  const reviews = getPublishableReviews(outletSlug)
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  if (reviews.length === 0) return null

  const scrollToSlide = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(index, reviews.length - 1))
    const slide = track.children[clamped] as HTMLElement | undefined
    if (slide) {
      track.scrollTo({ left: slide.offsetLeft, behavior: getScrollBehavior() })
    }
    setActiveIndex(clamped)
  }

  const handleScroll = () => {
    const track = trackRef.current
    if (!track || !track.children.length) return
    const slideWidth = (track.children[0] as HTMLElement).offsetWidth || 1
    const next = Math.round(track.scrollLeft / slideWidth)
    if (next !== activeIndex) setActiveIndex(Math.max(0, Math.min(next, reviews.length - 1)))
  }

  return (
    <section className="sk-reviews paper" aria-labelledby="verified-reviews-heading">
      <div className="wrap">
        <div className="sk-reviews__head">
          <div>
            <p className="t-label sk-reviews__eyebrow">Verified Guest Reviews</p>
            <h2 id="verified-reviews-heading" className="sk-reviews__title">
              {heading}
            </h2>
          </div>

          {reviews.length > 1 && (
            <div className="sk-carousel-controls" aria-label="Review carousel controls">
              <button
                type="button"
                className="sk-btn sk-btn--icon"
                disabled={activeIndex === 0}
                aria-label="Previous review"
                onClick={() => scrollToSlide(activeIndex - 1)}
              >
                ←
              </button>
              <button
                type="button"
                className="sk-btn sk-btn--icon"
                disabled={activeIndex === reviews.length - 1}
                aria-label="Next review"
                onClick={() => scrollToSlide(activeIndex + 1)}
              >
                →
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          className="sk-reviews__track"
          role="region"
          aria-roledescription="carousel"
          aria-label="Verified customer reviews"
          onScroll={handleScroll}
        >
          {reviews.map(review => {
            const branch = review.outletSlug !== 'general' ? getOutletBySlug(review.outletSlug) : undefined
            return (
              <figure key={review.id} className="sk-reviews__card">
                <p className="sk-reviews__rating t-caption" aria-label={`Rated ${review.rating} out of 5`}>
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                  <span>{review.rating} / 5</span>
                </p>
                <blockquote className="sk-reviews__quote">{review.content}</blockquote>
                <figcaption className="sk-reviews__meta">
                  <strong>{review.reviewerName}</strong>
                  <span className="t-caption">
                    {review.sourceUrl ? (
                      <ExternalLink href={review.sourceUrl}>
                        {REVIEW_SOURCE_LABELS[review.source]}
                      </ExternalLink>
                    ) : (
                      REVIEW_SOURCE_LABELS[review.source]
                    )}
                    {' · '}
                    {formatReviewDate(review.reviewDate)}
                    {branch && (
                      <>
                        {' · '}
                        <Link to={`/locate-us/${branch.slug}/`}>{branch.city}</Link>
                      </>
                    )}
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>

        {reviews.length > 1 && (
          <div className="sk-carousel-dots sk-reviews__dots" aria-label="Choose a review">
            {reviews.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                className="sk-carousel-dot"
                aria-label={`Show review ${idx + 1} of ${reviews.length}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => scrollToSlide(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

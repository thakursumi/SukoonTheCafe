import type { CSSProperties } from 'react'
import type { GalleryImage } from '../../../shared/types'
import { useReveal } from '../../lib/useReveal'
import { Photo } from '../gallery/Photo'
import { ExternalButtonLink } from '../ui/Button'

export function CommunitySection({
  instagram,
  photos,
}: {
  instagram?: string
  photos: GalleryImage[]
}) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.12 })
  if (!instagram) return null

  const strip = [photos[2], photos[3], photos[1], photos[0]].filter(Boolean)

  return (
    <section
      ref={ref}
      className="home-band home-community surface-paper"
      aria-labelledby="community-title"
    >
      <div className="wrap">
        <div
          className={`home-community__header motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <span className="t-label home-eyebrow">Community &middot; @sukoonthecafeindia</span>
          <h2 id="community-title" className="home-section-title">
            &ldquo;let coffee connect us.&rdquo;
          </h2>
          <p className="home-community__lead">
            Follow along for calm mornings, new sips, and everyday moments from our cafés across Chhattisgarh.
          </p>
          <ExternalButtonLink href={instagram} variant="outline">
            Follow on Instagram
          </ExternalButtonLink>
        </div>

        {strip.length > 0 && (
          <div className="home-community__strip">
            {strip.map((photo, index) => (
              <a
                key={photo.key}
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`home-community__tile motion-img-zoom motion-rise${visible ? ' is-visible' : ''}`}
                style={{ '--stagger-index': Math.min(index + 1, 4) } as CSSProperties}
                aria-label={`View Sukoon on Instagram: ${photo.caption} (opens in a new tab)`}
              >
                <Photo photo={photo} />
                <span className="home-community__overlay" aria-hidden="true">
                  <span>{photo.caption}</span>
                  <span>↗</span>
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { GalleryImage } from '../../../shared/types'
import { routes } from '../../data/routes'
import { useReveal } from '../../lib/useReveal'
import { Photo } from '../gallery/Photo'
import { ExternalLink, TextLink } from '../ui/TextLink'

export function GalleryPreviewSection({
  photos,
  instagram,
}: {
  photos: GalleryImage[]
  instagram?: string
}) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className="home-band home-gallery surface-sand"
      aria-labelledby="gallery-preview-title"
    >
      <div className="wrap">
        <div
          className={`home-gallery__header motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <div>
            <span className="t-label home-eyebrow">Inside Sukoon</span>
            <h2 id="gallery-preview-title" className="home-section-title">
              Real corners, warm light.
            </h2>
          </div>
          <div className="home-gallery__header-cta">
            <p className="t-body-sm home-gallery__desc">
              Authentic moments photographed inside Sukoon The Cafe — woven pendant lamps, arched seating, and the counter after dark.
            </p>
            {photos.length > 0 && (
              <TextLink to={routes.gallery}>See the gallery</TextLink>
            )}
          </div>
        </div>

        {photos.length === 0 ? (
          <p className="t-body">
            {instagram ? (
              <>
                See more of Sukoon on <ExternalLink href={instagram}>Instagram</ExternalLink>.
              </>
            ) : (
              'Photos will be added here.'
            )}
          </p>
        ) : (
          <div className="home-gallery__mosaic">
            {photos.slice(0, 4).map((photo, index) => (
              <figure
                key={photo.key}
                className={`home-polaroid home-polaroid--${index + 1} motion-rise${visible ? ' is-visible' : ''}`}
                style={{ '--stagger-index': Math.min(index + 1, 4) } as CSSProperties}
              >
                <Link
                  to={routes.gallery}
                  className="home-polaroid__link motion-img-zoom"
                  aria-label={`View gallery: ${photo.caption}`}
                >
                  <Photo photo={photo} />
                </Link>
                <figcaption className="home-polaroid__caption">
                  <span className="home-polaroid__index t-label">0{index + 1}</span>
                  <span>{photo.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

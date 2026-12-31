import type { CSSProperties } from 'react'
import type { GalleryImage, Settings } from '../../../shared/types'
import { routes } from '../../data/routes'
import { useReveal } from '../../lib/useReveal'
import { ArchFrame, CoffeeRingMark } from '../ui/BrandGraphics'
import { TextLink } from '../ui/TextLink'
import { Photo } from '../gallery/Photo'

export function BrandIntro({
  settings,
  fallbackPhoto,
}: {
  settings: Settings | null
  fallbackPhoto?: GalleryImage
}) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.14 })
  const photo = settings?.storyImage ?? fallbackPhoto
  const storyCopy =
    settings?.story ??
    'Come in for coffee, stay for something to eat, and make a little time for the people you came with. There’s room for a quiet moment on your own, too.'

  return (
    <section
      ref={ref}
      id="story"
      tabIndex={-1}
      className="home-band home-intro surface-espresso"
      aria-labelledby="brand-intro-title"
    >
      <CoffeeRingMark size={260} className="home-intro__watermark" />
      <div className="wrap home-intro__grid">
        <div
          className={`home-intro__copy motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <span className="t-label home-eyebrow home-eyebrow--inverse">A little room to unwind</span>
          <h2 id="brand-intro-title" className="home-intro__title">
            Good coffee.
            <br />
            Good company.
            <br />
            <em>A little Sukoon.</em>
          </h2>
          <p className="home-intro__lead">{storyCopy}</p>
          <p className="home-intro__note">
            Serving comforting cups and unhurried corners across Kanker, Raipur, Bhilai, and Jagdalpur in Chhattisgarh.
          </p>
          <div className="home-intro__actions">
            <TextLink to={routes.story} className="home-link--inverse">
              Our Story
            </TextLink>
          </div>
        </div>

        {photo && (
          <figure
            className={`home-intro__media motion-curtain${visible ? ' is-visible' : ''}`}
            aria-label="Inside Sukoon The Cafe"
          >
            <ArchFrame double className="home-intro__arch">
              <Photo photo={photo} />
            </ArchFrame>
            <figcaption className="t-caption home-intro__caption">
              Arched seating &middot; Sukoon The Cafe
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}

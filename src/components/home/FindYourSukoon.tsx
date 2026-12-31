import type { CSSProperties } from 'react'
import { useReveal } from '../../lib/useReveal'
import { CoffeeRingMark } from '../ui/BrandGraphics'

interface ExperienceMoment {
  key: string
  index: string
  title: string
  note: string
  layout: 'tall' | 'wide' | 'square' | 'editorial'
  image?: {
    avif?: string
    webp: string
    alt: string
    width: number
    height: number
    credit: string
    objectPosition?: string
  }
  credit?: string
}

const moments: readonly ExperienceMoment[] = [
  {
    key: 'morning-coffee',
    index: '01',
    title: 'Your morning coffee',
    note: 'A calm first cup before the day gathers speed.',
    layout: 'tall',
    image: {
      avif: '/media/hero-cup-mobile-756.avif',
      webp: '/media/hero-cup-mobile-756.webp',
      alt: 'Warm speckled ceramic latte cup with sunlit rosetta foam',
      width: 756,
      height: 756,
      credit: 'Beverage visual',
    },
  },
  {
    key: 'quiet-moment',
    index: '02',
    title: 'A quiet moment',
    note: 'Soft arched alcoves and natural light made for pausing alone.',
    layout: 'square',
    image: {
      avif: '/media/window-seating.avif',
      webp: '/media/window-seating.webp',
      alt: 'Wooden chairs and soft booth seating beside arched alcoves at Sukoon',
      width: 748,
      height: 1024,
      credit: 'Inside Sukoon',
    },
  },
  {
    key: 'catch-up',
    index: '03',
    title: 'A catch-up with friends',
    note: 'Unhurried tables where conversations stretch a little longer.',
    layout: 'editorial',
    credit: 'Slow living',
  },
  {
    key: 'chilled-pause',
    index: '04',
    title: 'A refreshing break',
    note: 'Iced espresso ribbons and chilled sips on warm afternoons.',
    layout: 'square',
    image: {
      avif: '/media/iced-latte-480.avif',
      webp: '/media/iced-latte-480.webp',
      alt: 'Chilled ribbed glass of iced latte on sunlit cream plaster',
      width: 480,
      height: 600,
      credit: 'Beverage visual',
      objectPosition: 'center 38%',
    },
  },
  {
    key: 'after-dark',
    index: '05',
    title: 'Warmth after dark',
    note: 'Glowing evening doors welcoming you in from the rush.',
    layout: 'wide',
    image: {
      avif: '/media/storefront.avif',
      webp: '/media/storefront.webp',
      alt: 'Illuminated Sukoon The Cafe entrance warmly glowing after dark',
      width: 666,
      height: 1024,
      credit: 'Sukoon exterior',
      objectPosition: 'center 42%',
    },
  },
] as const

export function FindYourSukoon() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className="home-band home-moments surface-warm"
      aria-labelledby="moments-title"
    >
      <div className="wrap">
        <div
          className={`home-moments__header motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <span className="t-label home-eyebrow">Find Your Sukoon</span>
          <h2 id="moments-title" className="home-section-title">
            What brings you in today?
          </h2>
          <p className="home-moments__lead">
            Whether it&rsquo;s ten quiet minutes with a cup or a full evening across the table, there&rsquo;s room for your pace.
          </p>
        </div>

        <div className="home-moments__mosaic">
          {moments.map((moment, idx) => (
            <article
              key={moment.key}
              className={`home-moment-card home-moment-card--${moment.layout}${moment.image ? ' motion-img-zoom' : ''} motion-rise${visible ? ' is-visible' : ''}`}
              style={{ '--stagger-index': Math.min(idx + 1, 4) } as CSSProperties}
            >
              {moment.image ? (
                <>
                  <picture className="home-moment-card__picture">
                    {moment.image.avif && <source type="image/avif" srcSet={moment.image.avif} />}
                    <source type="image/webp" srcSet={moment.image.webp} />
                    <img
                      src={moment.image.webp}
                      alt={moment.image.alt}
                      width={moment.image.width}
                      height={moment.image.height}
                      loading="lazy"
                      decoding="async"
                      style={moment.image.objectPosition ? { objectPosition: moment.image.objectPosition } : undefined}
                    />
                  </picture>
                  <span className="home-moment-card__scrim" aria-hidden="true" />
                </>
              ) : (
                <CoffeeRingMark size={190} className="home-moment-card__ring" />
              )}

              <div className="home-moment-card__overlay">
                <span className="t-label home-moment-card__index">
                  {moment.index} &middot; {moment.image?.credit ?? moment.credit}
                </span>
                <h3 className="home-moment-card__title">{moment.title}</h3>
                <p className="home-moment-card__note">{moment.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

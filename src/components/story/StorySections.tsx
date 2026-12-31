import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Outlet } from '../../../shared/types'
import { routes } from '../../data/routes'
import { REDUCED_MOTION_QUERY, scheduleRaf } from '../../lib/motion'
import { useReveal } from '../../lib/useReveal'
import { ArchFrame, CoffeeRingMark, SteamWisp } from '../ui/BrandGraphics'
import { ButtonLink } from '../ui/Button'
import { Cup } from '../ui/Cup'
import { Divider } from '../ui/Divider'
import { ExternalLink, TextLink } from '../ui/TextLink'

function formatCoords(url?: string): string | null {
  if (!url) return null
  const match = url.match(/destination=([0-9.-]+),([0-9.-]+)/)
  if (!match) return null
  const lat = Number(match[1])
  const lng = Number(match[2])
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return `${lat.toFixed(3)}° N, ${lng.toFixed(3)}° E`
}

/* ---------- 01. Cinematic Our Story Hero ---------- */
export function StoryHero() {
  return (
    <section className="st-hero surface-paper" aria-labelledby="story-hero-title">
      <div className="wrap st-hero__grid">
        <div className="st-hero__copy">
          <span className="t-label st-eyebrow">Our Story &middot; Sukoon The Cafe</span>
          <h1 id="story-hero-title" className="st-hero__title">
            More than coffee.
            <br />
            <em>A moment of Sukoon.</em>
          </h1>
          <p className="st-hero__lead">
            Created to feel warm, comforting, and peaceful in the middle of everyday chaos &mdash; a welcoming café corner across Chhattisgarh where people slow down naturally.
          </p>
          <div className="st-hero__actions">
            <a href="#meaning-of-sukoon" className="sk-btn sk-btn--primary">
              <span>Read our story</span>
              <span aria-hidden="true">↓</span>
            </a>
            <ButtonLink to={routes.outlets} variant="outline" className="st-btn-outline">
              <span>Find a Café</span>
            </ButtonLink>
          </div>
        </div>

        <figure className="st-hero__media">
          <ArchFrame double className="st-hero__arch">
            <picture>
              <source type="image/avif" srcSet="/media/window-seating.avif" />
              <img
                src="/media/window-seating.webp"
                alt="Wooden cane chairs and plush booth seating beside arched alcoves at Sukoon The Cafe"
                width={748}
                height={1024}
                fetchPriority="high"
                decoding="sync"
              />
            </picture>
          </ArchFrame>
          <figcaption className="t-caption st-hero__caption">
            Inside Sukoon &middot; Arched alcove seating
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- 02. The Meaning of Sukoon ---------- */
export function SukoonMeaning() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.14 })

  return (
    <section
      ref={ref}
      id="meaning-of-sukoon"
      tabIndex={-1}
      className="st-band st-meaning surface-espresso"
      aria-labelledby="meaning-title"
    >
      <CoffeeRingMark size={280} className="st-meaning__watermark" />
      <div className="wrap st-meaning__grid">
        <div
          className={`st-meaning__word-wrap motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <p className="st-meaning__devanagari t-devanagari" lang="hi">सुकून</p>
          <p className="st-meaning__translit t-label">su&middot;koon &middot; noun</p>
        </div>

        <div
          className={`st-meaning__copy motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 1 } as CSSProperties}
        >
          <span className="t-label st-eyebrow st-eyebrow--inverse">The Name Behind Every Cup</span>
          <h2 id="meaning-title" className="st-meaning__title">
            A calm pause in the middle of everyday rush.
          </h2>
          <p className="st-meaning__body">
            Inspired by the meaning of &ldquo;Sukoon,&rdquo; every corner of our café is shaped to help you slow down, breathe easy, and spend unhurried time with the people and moments that truly matter.
          </p>
          <p className="st-meaning__body st-meaning__body--muted">
            We believe cafés shouldn&rsquo;t just serve food and coffee &mdash; they should create feelings, conversations, and places you want to return to.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- 03. Brand Philosophy (Alternating Editorial Spreads) ---------- */
export function BrandPhilosophy() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.04, rootMargin: '0px 0px -10px 0px' })

  return (
    <section
      ref={ref}
      className="st-band st-philosophy surface-warm"
      aria-labelledby="philosophy-title"
    >
      <div className="wrap">
        <header
          className={`st-section-head motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <span className="t-label st-eyebrow">What Guides Us</span>
          <h2 id="philosophy-title" className="st-section-title">
            Thoughtfully built around comfort &amp; connection.
          </h2>
        </header>

        <div className="st-chapters">
          <article className="st-chapter">
            <div className={`st-chapter__copy motion-rise${visible ? ' is-visible' : ''}`}>
              <span className="t-label st-chapter__num">01 &middot; Slowing down</span>
              <h3 className="st-chapter__title">Room to breathe &amp; linger.</h3>
              <p className="st-chapter__text">
                Sukoon The Cafe was created to offer more than just food and coffee &mdash; a warm, inviting pause where soft interiors, cozy seating, and unhurried pacing let everyday noise fade into the background.
              </p>
            </div>
            <figure className={`st-chapter__media motion-curtain${visible ? ' is-visible' : ''}`}>
              <div className="st-chapter__frame">
                <picture>
                  <source type="image/avif" srcSet="/media/story-sketch-640.avif 640w, /media/story-sketch-960.avif 960w" sizes="(max-width: 820px) 92vw, 48vw" />
                  <source type="image/webp" srcSet="/media/story-sketch-640.webp 640w, /media/story-sketch-960.webp 960w" sizes="(max-width: 820px) 92vw, 48vw" />
                  <img
                    src="/media/story-sketch-960.webp"
                    alt="Warm watercolor café illustration showing arched seating and sunlit windows"
                    width={960}
                    height={640}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <figcaption className="t-caption">Editorial illustration &middot; Not a photograph of a specific outlet</figcaption>
            </figure>
          </article>

          <article className="st-chapter st-chapter--reverse">
            <div className={`st-chapter__copy motion-rise${visible ? ' is-visible' : ''}`}>
              <span className="t-label st-chapter__num">02 &middot; Everyday hospitality</span>
              <h3 className="st-chapter__title">Prepared with care, served with warmth.</h3>
              <p className="st-chapter__text">
                From handcrafted coffees to comforting plates meant for sharing across the table, every item on our menu is prepared thoughtfully so every visit feels both modern and familiar.
              </p>
            </div>
            <figure className={`st-chapter__media motion-curtain${visible ? ' is-visible' : ''}`}>
              <div className="st-chapter__frame st-chapter__frame--portrait">
                <picture>
                  <source type="image/avif" srcSet="/media/coffee/roasted-beans-480.avif 480w, /media/coffee/roasted-beans-760.avif 760w" sizes="(max-width: 820px) 92vw, 40vw" />
                  <source type="image/webp" srcSet="/media/coffee/roasted-beans-480.webp 480w, /media/coffee/roasted-beans-760.webp 760w" sizes="(max-width: 820px) 92vw, 40vw" />
                  <img
                    src="/media/coffee/roasted-beans-760.webp"
                    alt="Representative studio visual of roasted coffee beans on beige linen"
                    width={760}
                    height={950}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <figcaption className="t-caption">Representative craft visual</figcaption>
            </figure>
          </article>

          <article className="st-chapter">
            <div className={`st-chapter__copy motion-rise${visible ? ' is-visible' : ''}`}>
              <span className="t-label st-chapter__num">03 &middot; Connection</span>
              <h3 className="st-chapter__title">&ldquo;let coffee connect us.&rdquo;</h3>
              <p className="st-chapter__text">
                Our cafés combine cozy ambience, soothing music, and comforting flavours to create spaces where memories happen naturally &mdash; whether across a table of friends or during a quiet evening alone.
              </p>
            </div>
            <figure className={`st-chapter__media motion-curtain${visible ? ' is-visible' : ''}`}>
              <div className="st-chapter__frame st-chapter__frame--portrait">
                <picture>
                  <source type="image/avif" srcSet="/media/coffee-wall.avif" />
                  <img
                    src="/media/coffee-wall.webp"
                    alt="Café wall lettering inside Sukoon reading let coffee connect us."
                    width={768}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <figcaption className="t-caption">Inside Sukoon &middot; Wall lettering</figcaption>
            </figure>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- 04. Coffee & Craftsmanship (Preserves Signature Scroll-Linked Moka Pour!) ---------- */
export function CoffeeCraftBand() {
  const bandRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = bandRef.current
    if (!el) return
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY)
    let listening = false

    const measure = () => {
      const rect = el.getBoundingClientRect()
      const total = Math.max(1, rect.height + window.innerHeight * 0.25)
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.78 - rect.top) / total))
      el.style.setProperty('--st-pour', progress.toFixed(4))
    }

    const scheduled = scheduleRaf(measure)
    const sync = () => {
      if (reduced.matches) {
        if (listening) {
          window.removeEventListener('scroll', scheduled.run)
          window.removeEventListener('resize', scheduled.run)
          listening = false
        }
        scheduled.cancel()
        el.style.setProperty('--st-pour', '0.65')
        return
      }
      if (!listening) {
        window.addEventListener('scroll', scheduled.run, { passive: true })
        window.addEventListener('resize', scheduled.run, { passive: true })
        listening = true
      }
      measure()
    }

    sync()
    reduced.addEventListener('change', sync)
    return () => {
      reduced.removeEventListener('change', sync)
      if (listening) {
        window.removeEventListener('scroll', scheduled.run)
        window.removeEventListener('resize', scheduled.run)
      }
      scheduled.cancel()
    }
  }, [])

  return (
    <section
      ref={bandRef}
      className="st-band st-craft surface-paper"
      aria-labelledby="story-craft-title"
    >
      <div className="wrap st-craft__grid">
        <div className="st-craft__motif" aria-hidden="true">
          <div className="st-craft__pot">
            <svg viewBox="0 0 100 110">
              <g stroke="var(--palette-espresso)" strokeWidth="3" strokeLinejoin="round">
                <path d="M60 32q40-8 20 31l-7-6q16-19-9-14" fill="none" />
                <path d="m11 26 13 6 43-3-7 36H36L23 40Z" fill="var(--palette-caramel)" />
                <path d="m26 30 18-13 21 10Z" fill="var(--palette-latte-text)" />
                <path d="m38 65-10 25 41 1-10-26Z" fill="var(--palette-caramel)" />
                <path d="m43 34 4 27m2 9-4 16" fill="none" />
              </g>
            </svg>
          </div>
          <span className="st-craft__stream" />
          <Cup className="st-craft__cup" />
        </div>

        <div className="st-craft__content">
          <span className="t-label st-eyebrow">The Coffee Ritual</span>
          <h2 id="story-craft-title" className="st-section-title">
            Handcrafted cups, poured patiently.
          </h2>
          <p className="st-craft__lead">
            From espresso classics and manual V60 pours to cold brews, iced lattes, matcha, and hot chocolate, every drink at Sukoon is made to be enjoyed slowly &mdash; never rushed.
          </p>

          <div className="st-craft__pair">
            <figure className="st-craft__photo">
              <picture>
                <source type="image/avif" srcSet="/media/hero-cup-mobile-540.avif 540w, /media/hero-cup-mobile-756.avif 756w" sizes="(max-width: 720px) 44vw, 260px" />
                <img
                  src="/media/hero-cup-mobile-756.webp"
                  alt="Representative studio visual of warm speckled ceramic latte cup with microfoam art"
                  width={756}
                  height={756}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="t-caption">Hot espresso pours</figcaption>
            </figure>

            <figure className="st-craft__photo">
              <picture>
                <source type="image/avif" srcSet="/media/iced-latte-480.avif 480w, /media/iced-latte-760.avif 760w" sizes="(max-width: 720px) 44vw, 260px" />
                <img
                  src="/media/iced-latte-760.webp"
                  alt="Representative studio visual of chilled iced latte with espresso ribbons"
                  width={760}
                  height={950}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="t-caption">Chilled iced favourites</figcaption>
            </figure>
          </div>
          <p className="t-caption st-craft__note">Representative beverage visuals</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- 05. Food & Comfort ---------- */
const comfortItems = [
  {
    key: 'pizza',
    label: 'Hand-tossed pizzas',
    avif: '/media/food/margherita-pizza-480.avif 480w, /media/food/margherita-pizza-760.avif 760w',
    fallback: '/media/food/margherita-pizza-760.webp',
    alt: 'Representative studio visual of thin-crust Margherita pizza with fresh basil',
    w: 760,
    h: 950,
  },
  {
    key: 'pasta',
    label: 'Creamy pastas',
    avif: '/media/food/creamy-pasta-480.avif 480w, /media/food/creamy-pasta-760.avif 760w',
    fallback: '/media/food/creamy-pasta-760.webp',
    alt: 'Representative studio visual of creamy herb pasta in stoneware bowl',
    w: 760,
    h: 950,
  },
  {
    key: 'waffle',
    label: 'Warm waffles',
    avif: '/media/desserts/belgian-waffle-480.avif 480w, /media/desserts/belgian-waffle-760.avif 760w',
    fallback: '/media/desserts/belgian-waffle-760.webp',
    alt: 'Representative studio visual of golden Belgian waffle with dark chocolate drizzle',
    w: 760,
    h: 950,
  },
  {
    key: 'dessert',
    label: 'Indulgent desserts',
    avif: '/media/desserts/brownie-sundae-480.avif 480w, /media/desserts/brownie-sundae-760.avif 760w',
    fallback: '/media/desserts/brownie-sundae-760.webp',
    alt: 'Representative studio visual of warm chocolate brownie topped with vanilla bean ice cream',
    w: 760,
    h: 950,
  },
] as const

export function FoodComfortSpread() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className="st-band st-food surface-light"
      aria-labelledby="story-food-title"
    >
      <div className="wrap">
        <div className={`st-food__head motion-rise${visible ? ' is-visible' : ''}`}>
          <div>
            <span className="t-label st-eyebrow">From the Kitchen &amp; Sweet Table</span>
            <h2 id="story-food-title" className="st-section-title">
              Comforting flavours meant to be shared.
            </h2>
          </div>
          <div className="st-food__head-cta">
            <p className="t-body-sm st-food__note">
              Beyond coffee, our kitchen serves pizzas, creamy pastas, sandwiches, Chinese starters, waffles, brownies, and desserts prepared with care.
            </p>
            <ButtonLink to={routes.menu} variant="primary">
              <span>Explore Menu</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>

        <div className="st-food__grid">
          {comfortItems.map((item, idx) => (
            <figure
              key={item.key}
              className={`st-food__card motion-img-zoom motion-rise${visible ? ' is-visible' : ''}`}
              style={{ '--stagger-index': idx } as CSSProperties}
            >
              <Link to={routes.menu} aria-label={`Explore ${item.label} on the menu`}>
                <picture>
                  <source type="image/avif" srcSet={item.avif} sizes="(max-width: 720px) 46vw, 280px" />
                  <img
                    src={item.fallback}
                    alt={item.alt}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </Link>
              <figcaption className="st-food__caption">{item.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className="t-caption st-food__disclaimer">
          Representative studio visuals &mdash; explore the digital menu for all 131 verified items and INR prices.
        </p>
      </div>
    </section>
  )
}

/* ---------- 06. Moments at Sukoon ---------- */
const momentsList = [
  { num: '01', title: 'A quick coffee break', body: 'Step out of a busy afternoon for ten quiet minutes and a freshly poured cup.' },
  { num: '02', title: 'A peaceful solo evening', body: 'Bring a book, sit by the arched alcove, and unwind at your own unhurried pace.' },
  { num: '03', title: 'A comfortable pause', body: 'Warm interiors and soothing music shaped to feel calm and welcoming every visit.' },
  { num: '04', title: 'Long conversations', body: 'Pull up another chair over pizza, pasta, and warm desserts with the people you love.' },
] as const

export function MomentsBand() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.12 })

  return (
    <section
      ref={ref}
      className="st-band st-moments surface-warm"
      aria-labelledby="story-moments-title"
    >
      <div className="wrap">
        <span className="t-label st-eyebrow">Everyday Moments</span>
        <h2 id="story-moments-title" className="st-section-title">
          Built for the moments you return to.
        </h2>

        <div className="st-moments__grid">
          {momentsList.map((m, idx) => (
            <article
              key={m.num}
              className={`st-moment motion-rise${visible ? ' is-visible' : ''}`}
              style={{ '--stagger-index': idx } as CSSProperties}
            >
              <span className="t-label st-moment__num">{m.num}</span>
              <h3 className="st-moment__title">{m.title}</h3>
              <p className="st-moment__body t-body-sm">{m.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 07. Authentic Café Atmosphere Collage ---------- */
const realPhotos = [
  { key: 'counter', avif: '/media/counter.avif', webp: '/media/counter.webp', alt: 'Woven pendant lamps glowing above a Sukoon coffee counter', caption: 'At the coffee counter', w: 749, h: 1024 },
  { key: 'seating', avif: '/media/window-seating.avif', webp: '/media/window-seating.webp', alt: 'Cane chairs and soft booth seating beside arched alcoves at Sukoon', caption: 'A seat by the window', w: 748, h: 1024 },
  { key: 'wall', avif: '/media/coffee-wall.avif', webp: '/media/coffee-wall.webp', alt: 'Sukoon wall lettering reading let coffee connect us.', caption: 'A note on the wall', w: 768, h: 1024 },
  { key: 'storefront', avif: '/media/storefront.avif', webp: '/media/storefront.webp', alt: 'Illuminated Sukoon The Cafe entrance after dark', caption: 'After dark', w: 666, h: 1024 },
] as const

export function AtmosphereCollage() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className="st-band st-atmosphere surface-sand"
      aria-labelledby="story-atmosphere-title"
    >
      <div className="wrap">
        <div className="st-atmosphere__head">
          <div>
            <span className="t-label st-eyebrow">Authentic Spaces</span>
            <h2 id="story-atmosphere-title" className="st-section-title">
              Warm light, familiar corners.
            </h2>
          </div>
          <TextLink to={routes.gallery}>See the gallery</TextLink>
        </div>

        <div className="st-atmosphere__grid">
          {realPhotos.map((photo, idx) => (
            <figure
              key={photo.key}
              className={`st-atmosphere__card st-atmosphere__card--${idx + 1} motion-curtain${visible ? ' is-visible' : ''}`}
            >
              <Link to={routes.gallery} className="motion-img-zoom" aria-label={`View gallery: ${photo.caption}`}>
                <picture>
                  <source type="image/avif" srcSet={photo.avif} />
                  <img
                    src={photo.webp}
                    alt={photo.alt}
                    width={photo.w}
                    height={photo.h}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </Link>
              <figcaption className="t-caption">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 08. Growing Multi-Outlet Presence (Zero Fabricated Dates/Timelines) ---------- */
export function GrowingPresence({ outlets }: { outlets: Outlet[] }) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.12 })

  return (
    <section
      ref={ref}
      className="st-band st-presence surface-espresso"
      aria-labelledby="story-presence-title"
    >
      <div className="wrap st-presence__grid">
        <div className={`st-presence__intro motion-rise${visible ? ' is-visible' : ''}`}>
          <span className="t-label st-eyebrow st-eyebrow--inverse">Across Chhattisgarh</span>
          <h2 id="story-presence-title" className="st-section-title st-section-title--inverse">
            Same warmth at every Sukoon.
          </h2>
          <p className="st-presence__lead">
            As a growing café chain across Chhattisgarh, our goal stays simple across every city we serve &mdash; comforting experiences, meaningful conversations, and a little bit of peace in every sip and bite.
          </p>
          <ButtonLink to={routes.outlets} variant="secondary">
            <span>Find a Café</span>
            <span className="link-arrow" aria-hidden="true">↗</span>
          </ButtonLink>
        </div>

        <ul className="st-presence__list">
          {outlets.map((outlet, idx) => {
            const coords = formatCoords(outlet.directions)
            return (
              <li
                key={outlet.key}
                className={`st-presence__row motion-rise${visible ? ' is-visible' : ''}`}
                style={{ '--stagger-index': Math.min(idx + 1, 4) } as CSSProperties}
              >
                <span className="t-label st-presence__num">0{idx + 1}</span>
                <div>
                  <Link to={`${routes.outlets}${outlet.key}/`} className="st-presence__city">
                    {outlet.city}
                  </Link>
                  <p className="st-presence__meta t-caption">
                    {outlet.address ?? 'Chhattisgarh'}
                    {coords ? ` · ${coords}` : ''}
                  </p>
                </div>
                {outlet.directions && (
                  <ExternalLink href={outlet.directions} className="st-presence__dir">
                    Directions
                  </ExternalLink>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- 09. Final Emotional Brand Statement & CTA ---------- */
export function ClosingStatement() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.14 })

  return (
    <section
      ref={ref}
      className="st-band st-closing surface-paper"
      aria-labelledby="story-closing-title"
    >
      <div className="wrap st-closing__inner">
        <div className="st-closing__mark" aria-hidden="true">
          <SteamWisp size={34} />
        </div>
        <h2
          id="story-closing-title"
          className={`st-closing__quote motion-rise${visible ? ' is-visible' : ''}`}
        >
          At Sukoon, it&rsquo;s never just about&nbsp;<em>coffee.</em>
        </h2>
        <p className="st-closing__sub">
          It&rsquo;s about comfort, conversations, and finding your little pause in the middle of life.
        </p>
        <Divider variant="sprig" className="st-closing__divider" />
        <div className="st-closing__actions">
          <ButtonLink to={routes.menu} variant="primary">
            <span>Explore Menu</span>
            <span className="link-arrow" aria-hidden="true">↗</span>
          </ButtonLink>
          <ButtonLink to={routes.outlets} variant="outline" className="st-btn-outline">
            <span>Find a Café</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

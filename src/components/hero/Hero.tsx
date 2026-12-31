import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react'
import { routes } from '../../data/routes'
import { REDUCED_MOTION_QUERY, scheduleRaf } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { Cup } from '../ui/Cup'

function ArrowUpRightIcon() {
  return (
    <svg
      className="hero__btn-icon hero__btn-icon--arrow"
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg
      className="hero__btn-icon hero__btn-icon--pin"
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 14.2S12.8 10.1 12.8 6.4a4.8 4.8 0 1 0-9.6 0c0 3.7 4.8 7.8 4.8 7.8Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6.4" r="1.7" stroke="currentColor" strokeWidth="1.45" />
    </svg>
  )
}

function HeroSteamLayer() {
  return (
    <div className="hero__steam-layer" aria-hidden="true">
      <span className="hero__steam-plume hero__steam-plume--a" />
      <span className="hero__steam-plume hero__steam-plume--b" />
      <span className="hero__steam-plume hero__steam-plume--c" />
      <span className="hero__steam-plume hero__steam-plume--d" />
    </div>
  )
}

function HeroMedia({
  imageError,
  onLoad,
  onError,
}: {
  imageError: boolean
  onLoad: () => void
  onError: () => void
}) {
  if (imageError) {
    return (
      <div className="hero__fallback" role="img" aria-label="Handcrafted ceramic coffee cup illustration for Sukoon The Cafe">
        <span className="hero__fallback-glow" aria-hidden="true" />
        <Cup className="hero__fallback-cup" />
        <HeroSteamLayer />
      </div>
    )
  }

  return (
    <>
      <picture className="hero__picture">
        <source
          media="(max-width: 959px)"
          type="image/avif"
          srcSet="/media/hero-cup-mobile-540.avif 540w, /media/hero-cup-mobile-756.avif 756w"
          sizes="(max-width: 600px) 92vw, 520px"
        />
        <source
          media="(max-width: 959px)"
          type="image/webp"
          srcSet="/media/hero-cup-mobile-540.webp 540w, /media/hero-cup-mobile-756.webp 756w"
          sizes="(max-width: 600px) 92vw, 520px"
        />
        <source
          type="image/avif"
          srcSet="/media/hero-cup-640.avif 640w, /media/hero-cup-960.avif 960w, /media/hero-cup-1344.avif 1344w"
          sizes="(min-width: 1440px) 1440px, 100vw"
        />
        <source
          type="image/webp"
          srcSet="/media/hero-cup-640.webp 640w, /media/hero-cup-960.webp 960w, /media/hero-cup-1344.webp 1344w"
          sizes="(min-width: 1440px) 1440px, 100vw"
        />
        <img
          src="/media/hero-cup-1344.webp"
          alt="Handcrafted matte cream speckled ceramic latte cup with velvety rosetta microfoam, wispy rising steam, and two roasted coffee beans resting on a sunlit linen tabletop with olive-leaf shadows"
          width={1344}
          height={756}
          fetchPriority="high"
          decoding="sync"
          className="hero__image"
          onLoad={onLoad}
          onError={onError}
        />
      </picture>
      <span className="hero__crema-glow" aria-hidden="true" />
      <HeroSteamLayer />
    </>
  )
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [ambientActive, setAmbientActive] = useState(true)

  // Pause infinite CSS ambient motion when scrolled offscreen or tab is hidden.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    let inView = true
    const sync = () => setAmbientActive(inView && !document.hidden)

    let observer: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting
          sync()
        },
        { threshold: 0.02 },
      )
      observer.observe(hero)
    }

    document.addEventListener('visibilitychange', sync)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  // Passive scroll-driven storytelling progress (--hero-progress: 0 -> 1), zero pinning / hijacking.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY)
    let listening = false

    const measure = () => {
      const rect = hero.getBoundingClientRect()
      const distance = Math.max(1, rect.height)
      const progress = Math.min(1, Math.max(0, -rect.top / distance))
      hero.style.setProperty('--hero-progress', progress.toFixed(4))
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
        hero.style.setProperty('--hero-progress', '0')
        hero.style.setProperty('--hero-px', '0px')
        hero.style.setProperty('--hero-py', '0px')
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

  // Restrained depth parallax for fine desktop pointers only.
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const hero = heroRef.current
    if (!hero || window.matchMedia(REDUCED_MOTION_QUERY).matches) return
    const rect = hero.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5
    const normY = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5
    hero.style.setProperty('--hero-px', `${(normX * 18).toFixed(2)}px`)
    hero.style.setProperty('--hero-py', `${(normY * 12).toFixed(2)}px`)
  }

  function handlePointerLeave() {
    const hero = heroRef.current
    if (!hero) return
    hero.style.setProperty('--hero-px', '0px')
    hero.style.setProperty('--hero-py', '0px')
  }

  function handleScrollCue(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const story = document.getElementById('story')
    if (!story) return
    event.preventDefault()
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches
    story.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
    window.setTimeout(() => story.focus({ preventScroll: true }), reduced ? 0 : 480)
  }

  const heroClasses = [
    'hero',
    'surface-paper',
    imageLoaded ? 'is-photo-ready' : '',
    imageError ? 'is-fallback' : '',
    ambientActive ? '' : 'is-paused',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      ref={heroRef}
      className={heroClasses}
      aria-labelledby="hero-title"
      data-ambient={ambientActive ? 'active' : 'paused'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Visual Stage: Full-bleed sunlit canvas on desktop, arched editorial frame on mobile */}
      <div className="hero__media-shell">
        <div className="hero__media-frame">
          <div className="hero__media-anchor">
            <HeroMedia
              imageError={imageError}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          </div>
          <span className="hero__sun-drift" aria-hidden="true" />
          <span className="hero__scroll-veil" aria-hidden="true" />
        </div>
        <span className="hero__scrim" aria-hidden="true" />
      </div>

      {/* Editorial Foreground */}
      <div className="hero__inner wrap">
        <div className="hero__copy">
          <p
            className="hero__eyebrow t-label hero-enter"
            style={{ '--hero-delay': '0ms' } as CSSProperties}
          >
            Kanker &middot; Raipur &middot; Bhilai &middot; Jagdalpur
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-mask">
              <span
                className="hero__title-line"
                style={{ '--hero-delay': '50ms' } as CSSProperties}
              >
                A little pause.
              </span>
            </span>
            <span className="hero__title-mask">
              <span
                className="hero__title-line hero__title-accent"
                style={{ '--hero-delay': '130ms' } as CSSProperties}
              >
                A lot of Sukoon.
              </span>
            </span>
          </h1>

          <p
            className="hero__lead hero-enter"
            style={{ '--hero-delay': '190ms' } as CSSProperties}
          >
            Handcrafted coffee, comforting flavours and moments worth slowing down for.
          </p>

          <div
            className="hero__actions hero-enter"
            style={{ '--hero-delay': '260ms' } as CSSProperties}
          >
            <ButtonLink to={routes.menu} variant="primary" className="hero__cta hero__cta-primary">
              <span className="hero__cta-label">Explore Menu</span>
              <ArrowUpRightIcon />
            </ButtonLink>
            <ButtonLink to={routes.outlets} variant="outline" className="hero__cta hero__cta-secondary">
              <PinIcon />
              <span className="hero__cta-label">Find a Café</span>
            </ButtonLink>
          </div>
        </div>

        <a
          href="#story"
          className="hero__scroll-cue hero-enter"
          style={{ '--hero-delay': '340ms' } as CSSProperties}
          onClick={handleScrollCue}
        >
          <span className="hero__scroll-track" aria-hidden="true">
            <span className="hero__scroll-bead" />
          </span>
          <span className="hero__scroll-label">Scroll to explore</span>
        </a>
      </div>

      {/* Organic curved espresso horizon bridging into #story */}
      <div className="hero__horizon" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" focusable="false">
          <path d="M0,72 L0,46 Q720,-20 1440,46 L1440,72 Z" />
        </svg>
      </div>
    </section>
  )
}

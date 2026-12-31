import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { MenuItem } from '../../../shared/types'
import { routes } from '../../data/routes'
import { scheduleRaf } from '../../lib/motion'
import { useReveal } from '../../lib/useReveal'
import { BotanicalSprig, SteamWisp } from '../ui/BrandGraphics'
import { CarouselControls } from '../ui/CarouselControls'
import { TextLink } from '../ui/TextLink'

interface SignatureCard {
  key: string
  category: string
  title: string
  description: string
  price?: string
  photo?: {
    avifSrcSet: string
    webpSrcSet: string
    fallback: string
    alt: string
    width: number
    height: number
  }
  plate?: 'cocoa' | 'pizza' | 'waffle' | 'pasta' | 'dessert'
  href: string
}

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

function EditorialPlate({ variant }: { variant: NonNullable<SignatureCard['plate']> }) {
  return (
    <div className={`home-sig-plate home-sig-plate--${variant}`} aria-hidden="true">
      <div className="home-sig-plate__frame">
        {variant === 'cocoa' && <SteamWisp size={48} className="home-sig-plate__mark" />}
        {variant === 'pizza' && (
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none" className="home-sig-plate__mark">
            <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="32" cy="32" r="16" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <path d="M32 10v44M10 32h44" stroke="currentColor" strokeWidth="1" opacity="0.45" />
            <circle cx="24" cy="23" r="2.2" fill="currentColor" opacity="0.55" />
            <circle cx="41" cy="25" r="2" fill="currentColor" opacity="0.55" />
            <circle cx="25" cy="41" r="2" fill="currentColor" opacity="0.55" />
            <circle cx="39" cy="40" r="2.4" fill="currentColor" opacity="0.55" />
          </svg>
        )}
        {variant === 'waffle' && (
          <svg width="54" height="54" viewBox="0 0 64 64" fill="none" className="home-sig-plate__mark">
            <rect x="14" y="14" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="1.35" />
            <path d="M14 26h36M14 38h36M26 14v36M38 14v36" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
          </svg>
        )}
        {variant === 'pasta' && <BotanicalSprig size={54} className="home-sig-plate__mark" />}
        {variant === 'dessert' && (
          <svg width="54" height="54" viewBox="0 0 64 64" fill="none" className="home-sig-plate__mark">
            <path d="M14 34h36v13a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V34Z" stroke="currentColor" strokeWidth="1.35" />
            <path d="M14 34 38 19l12 15" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
            <path d="M14 42h36" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <circle cx="38" cy="14" r="3" stroke="currentColor" strokeWidth="1.25" />
          </svg>
        )}
        <span className="t-label home-sig-plate__note">Studio photo pending</span>
      </div>
    </div>
  )
}

function buildCards(items: MenuItem[]): SignatureCard[] {
  const find = (key: string) => items.find(entry => entry.key === key)
  const formatPrice = (item?: MenuItem) =>
    item?.priceVerified && item.priceInPaise !== undefined
      ? rupees.format(item.priceInPaise / 100)
      : undefined

  const specialty = find('specialty-coffee')
  const hotChoc = find('hot-chocolate')
  const pizza = find('pizza')
  const waffles = find('waffles')
  const pasta = find('pesto-pasta')
  const desserts = find('desserts')

  return [
    {
      key: 'specialty-coffee',
      category: specialty?.category ?? 'From the bar',
      title: specialty?.name ?? 'Specialty coffee',
      description: 'Velvety espresso classics poured warm in ceramic ware for unhurried mornings.',
      price: formatPrice(specialty),
      photo: {
        avifSrcSet: '/media/hero-cup-mobile-540.avif 540w, /media/hero-cup-mobile-756.avif 756w',
        webpSrcSet: '/media/hero-cup-mobile-540.webp 540w, /media/hero-cup-mobile-756.webp 756w',
        fallback: '/media/hero-cup-mobile-756.webp',
        alt: 'Speckled cream ceramic latte cup with rosetta microfoam and rising steam',
        width: 756,
        height: 756,
      },
      href: `${routes.menu}#category-0`,
    },
    {
      key: 'cold-coffee',
      category: 'From the bar',
      title: 'Cold coffee & iced lattes',
      description: 'Layered chilled espresso swirled with creamy milk over clear ice.',
      photo: {
        avifSrcSet: '/media/iced-latte-480.avif 480w, /media/iced-latte-760.avif 760w',
        webpSrcSet: '/media/iced-latte-480.webp 480w, /media/iced-latte-760.webp 760w',
        fallback: '/media/iced-latte-760.webp',
        alt: 'Tall ribbed glass of iced latte with golden espresso swirls on warm cream plaster',
        width: 760,
        height: 950,
      },
      href: `${routes.menu}#category-0`,
    },
    {
      key: 'hot-chocolate',
      category: hotChoc?.category ?? 'From the bar',
      title: hotChoc?.name ?? 'Hot chocolate',
      description: hotChoc?.description ?? 'A warm, comforting cup of rich chocolate.',
      price: formatPrice(hotChoc),
      plate: 'cocoa',
      href: `${routes.menu}#category-0`,
    },
    {
      key: 'pizza',
      category: pizza?.category ?? 'From the kitchen',
      title: pizza?.name ?? 'Pizza',
      description: pizza?.description ?? 'Freshly baked slices meant for sharing across the table.',
      price: formatPrice(pizza),
      photo: {
        avifSrcSet: '/media/food/margherita-pizza-480.avif 480w, /media/food/margherita-pizza-760.avif 760w',
        webpSrcSet: '/media/food/margherita-pizza-480.webp 480w, /media/food/margherita-pizza-760.webp 760w',
        fallback: '/media/food/margherita-pizza-760.webp',
        alt: 'Representative studio visual of thin-crust Margherita pizza with fresh basil on a warm wooden board',
        width: 760,
        height: 950,
      },
      href: `${routes.menu}#category-1`,
    },
    {
      key: 'waffles',
      category: waffles?.category ?? 'Something sweet',
      title: waffles?.name ?? 'Waffles',
      description: waffles?.description ?? 'Warm, golden café waffles crafted for sweet pauses.',
      price: formatPrice(waffles),
      photo: {
        avifSrcSet: '/media/desserts/belgian-waffle-480.avif 480w, /media/desserts/belgian-waffle-760.avif 760w',
        webpSrcSet: '/media/desserts/belgian-waffle-480.webp 480w, /media/desserts/belgian-waffle-760.webp 760w',
        fallback: '/media/desserts/belgian-waffle-760.webp',
        alt: 'Representative studio visual of crisp golden Belgian waffle drizzled with dark chocolate on speckled ceramic',
        width: 760,
        height: 950,
      },
      href: `${routes.menu}#category-2`,
    },
    {
      key: 'pasta',
      category: pasta?.category ?? 'From the kitchen',
      title: 'Pastas & comfort bowls',
      description: 'Creamy, comforting plates made to linger over with good company.',
      price: formatPrice(pasta),
      photo: {
        avifSrcSet: '/media/food/creamy-pasta-480.avif 480w, /media/food/creamy-pasta-760.avif 760w',
        webpSrcSet: '/media/food/creamy-pasta-480.webp 480w, /media/food/creamy-pasta-760.webp 760w',
        fallback: '/media/food/creamy-pasta-760.webp',
        alt: 'Representative studio visual of creamy herb pasta swirled in a speckled ceramic bowl beside a brass fork',
        width: 760,
        height: 950,
      },
      href: `${routes.menu}#category-1`,
    },
    {
      key: 'desserts',
      category: desserts?.category ?? 'Something sweet',
      title: desserts?.name ?? 'Desserts',
      description: desserts?.description ?? 'Something sweet to round off your moment of Sukoon.',
      price: formatPrice(desserts),
      photo: {
        avifSrcSet: '/media/desserts/brownie-sundae-480.avif 480w, /media/desserts/brownie-sundae-760.avif 760w',
        webpSrcSet: '/media/desserts/brownie-sundae-480.webp 480w, /media/desserts/brownie-sundae-760.webp 760w',
        fallback: '/media/desserts/brownie-sundae-760.webp',
        alt: 'Representative studio visual of dark chocolate brownie topped with melting vanilla bean ice cream',
        width: 760,
        height: 950,
      },
      href: `${routes.menu}#category-2`,
    },
  ]
}

export function SignatureShowcase({ items }: { items: MenuItem[] }) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 })
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const cards = buildCards(items)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const syncBounds = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      const current = track.scrollLeft
      setCanPrev(current > 4)
      setCanNext(current < maxScroll - 4)

      if (current >= maxScroll - 4 && maxScroll > 0) {
        setActiveIndex(cards.length - 1)
        return
      }
      if (current <= 4) {
        setActiveIndex(0)
        return
      }

      const ratio = current / maxScroll
      setActiveIndex(Math.round(ratio * (cards.length - 1)))
    }

    const scheduled = scheduleRaf(syncBounds)
    track.addEventListener('scroll', scheduled.run, { passive: true })
    window.addEventListener('resize', scheduled.run, { passive: true })
    syncBounds()
    return () => {
      track.removeEventListener('scroll', scheduled.run)
      window.removeEventListener('resize', scheduled.run)
      scheduled.cancel()
    }
  }, [cards.length])

  function scrollToCard(index: number) {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(cards.length - 1, index))
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const targetLeft = (clamped / Math.max(1, cards.length - 1)) * maxScroll
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: targetLeft,
      behavior: reduced ? 'instant' : 'smooth',
    })
    setActiveIndex(clamped)
    setCanPrev(targetLeft > 4)
    setCanNext(targetLeft < maxScroll - 4)
  }

  return (
    <section
      ref={ref}
      className="home-band home-signatures surface-paper"
      aria-labelledby="signatures-title"
    >
      <div className="wrap">
        <div
          className={`home-signatures__header motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <div>
            <span className="t-label home-eyebrow">Signature Menu Highlights</span>
            <h2 id="signatures-title" className="home-section-title">
              Crafted for slow sips &amp; shared plates.
            </h2>
          </div>
          <div className="home-signatures__header-side">
            <TextLink to={routes.menu}>View full menu &amp; PDF</TextLink>
            <CarouselControls
              count={cards.length}
              activeIndex={activeIndex}
              canPrev={canPrev}
              canNext={canNext}
              onPrev={() => scrollToCard(activeIndex - 1)}
              onNext={() => scrollToCard(activeIndex + 1)}
              onSelect={scrollToCard}
              label="Signature menu carousel controls"
            />
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="home-sig-track"
        role="region"
        aria-roledescription="carousel"
        aria-label="Signature food and beverages"
        tabIndex={0}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            scrollToCard(activeIndex + 1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            scrollToCard(activeIndex - 1)
          }
        }}
      >
        {cards.map((card, index) => (
          <article
            key={card.key}
            className={`home-sig-card motion-rise${visible ? ' is-visible' : ''}`}
            style={{ '--stagger-index': Math.min(index, 4) } as CSSProperties}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${cards.length}: ${card.title}`}
          >
            <Link to={card.href} className="home-sig-card__media motion-img-zoom">
              {card.photo ? (
                <picture>
                  <source
                    type="image/avif"
                    srcSet={card.photo.avifSrcSet}
                    sizes="(max-width: 600px) 78vw, 310px"
                  />
                  <source
                    type="image/webp"
                    srcSet={card.photo.webpSrcSet}
                    sizes="(max-width: 600px) 78vw, 310px"
                  />
                  <img
                    src={card.photo.fallback}
                    alt={card.photo.alt}
                    width={card.photo.width}
                    height={card.photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              ) : (
                <EditorialPlate variant={card.plate ?? 'dessert'} />
              )}
            </Link>

            <div className="home-sig-card__body">
              <div className="home-sig-card__meta">
                <span className="t-label home-sig-card__category">{card.category}</span>
                {card.price && <span className="t-price home-sig-card__price">{card.price}</span>}
              </div>
              <h3 className="home-sig-card__title">
                <Link to={card.href}>{card.title}</Link>
              </h3>
              <p className="home-sig-card__desc t-body-sm">{card.description}</p>
              <span className="home-sig-card__cta t-caption" aria-hidden="true">
                Explore in menu <span className="link-arrow">↗</span>
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="wrap home-signatures__footnote">
        <p className="t-caption">
          Representative studio visuals for menu categories. Full item list and prices are available inside our downloadable café menu PDF on the <Link to={routes.menu}>Menu page</Link>.
        </p>
      </div>
    </section>
  )
}

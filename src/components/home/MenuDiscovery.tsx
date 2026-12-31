import { useState, type CSSProperties } from 'react'
import { MENU_PDF_URL, routes } from '../../data/routes'
import { useReveal } from '../../lib/useReveal'
import { ArchFrame } from '../ui/BrandGraphics'
import { ButtonLink } from '../ui/Button'
import { ExternalLink } from '../ui/TextLink'

interface MenuCategoryPreview {
  key: string
  index: string
  label: string
  summary: string
  highlights: readonly string[]
  image: {
    avif: string
    webp: string
    fallback: string
    alt: string
    width: number
    height: number
  }
}

const categoryPreviews: readonly MenuCategoryPreview[] = [
  {
    key: 'beverages',
    index: '01',
    label: 'Coffee & Beverages',
    summary: 'Espresso classics, cold coffee, iced lattes, hot chocolate, frappes, and refreshing chilled sips.',
    highlights: ['Espresso classics', 'Cold coffee', 'Iced lattes', 'Hot chocolate'],
    image: {
      avif: '/media/iced-latte-480.avif 480w, /media/iced-latte-760.avif 760w',
      webp: '/media/iced-latte-480.webp 480w, /media/iced-latte-760.webp 760w',
      fallback: '/media/iced-latte-760.webp',
      alt: 'Handcrafted iced latte with golden espresso swirls on warm cream plaster',
      width: 760,
      height: 950,
    },
  },
  {
    key: 'kitchen',
    index: '02',
    label: 'From the Kitchen',
    summary: 'Comforting plates built for sharing — pizzas, creamy pastas, sandwiches, wraps, and warm bowls.',
    highlights: ['Pizza', 'Pastas', 'Sandwiches', 'Garlic\u00A0bread', 'Fries\u00A0&\u00A0nachos'],
    image: {
      avif: '/media/food/margherita-pizza-480.avif 480w, /media/food/margherita-pizza-760.avif 760w',
      webp: '/media/food/margherita-pizza-480.webp 480w, /media/food/margherita-pizza-760.webp 760w',
      fallback: '/media/food/margherita-pizza-760.webp',
      alt: 'Representative studio visual of thin-crust Margherita pizza with fresh basil',
      width: 760,
      height: 950,
    },
  },
  {
    key: 'desserts',
    index: '03',
    label: 'Something Sweet',
    summary: 'Warm golden waffles, rich brownies, and café desserts made to pair with your evening cup.',
    highlights: ['Waffles', 'Brownies', 'Desserts', 'Thick\u00A0shakes'],
    image: {
      avif: '/media/desserts/brownie-sundae-480.avif 480w, /media/desserts/brownie-sundae-760.avif 760w',
      webp: '/media/desserts/brownie-sundae-480.webp 480w, /media/desserts/brownie-sundae-760.webp 760w',
      fallback: '/media/desserts/brownie-sundae-760.webp',
      alt: 'Representative studio visual of dark chocolate brownie topped with vanilla bean ice cream',
      width: 760,
      height: 950,
    },
  },
] as const

export function MenuDiscovery() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.12 })
  const [selected, setSelected] = useState(0)
  const active = categoryPreviews[selected]

  return (
    <section
      ref={ref}
      className="home-band home-menu surface-paper"
      aria-labelledby="menu-discovery-title"
    >
      <div className="wrap home-menu__grid">
        <div
          className={`home-menu__left motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <span className="t-label home-eyebrow">Menu Discovery</span>
          <h2 id="menu-discovery-title" className="home-section-title">
            Crafted with love, served with&nbsp;<em>Sukoon.</em>
          </h2>

          <div className="home-menu__categories" role="tablist" aria-label="Menu categories preview">
            {categoryPreviews.map((cat, idx) => {
              const isSelected = idx === selected
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`home-menu__cat${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setSelected(idx)}
                  onMouseEnter={() => setSelected(idx)}
                >
                  <span className="t-label home-menu__cat-index">{cat.index}</span>
                  <span className="home-menu__cat-label">{cat.label}</span>
                  <span className="home-menu__cat-arrow" aria-hidden="true">→</span>
                </button>
              )
            })}
          </div>

          <p className="home-menu__summary t-body">{active.summary}</p>
          <ul className="home-menu__tags" aria-label={`${active.label} highlights`}>
            {active.highlights.map(tag => (
              <li key={tag} className="sk-badge sk-badge--neutral">{tag}</li>
            ))}
          </ul>

          <div className="home-menu__actions">
            <ButtonLink to={routes.menu} variant="primary">
              <span>Explore Full Menu</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </ButtonLink>
            <ExternalLink href={MENU_PDF_URL} className="home-menu__pdf-link">
              Full menu PDF (8 MB)
            </ExternalLink>
          </div>
        </div>

        <div className={`home-menu__right motion-curtain${visible ? ' is-visible' : ''}`}>
          <ArchFrame double className="home-menu__arch">
            {categoryPreviews.map((cat, idx) => (
              <div
                key={cat.key}
                className={`home-menu__panel${idx === selected ? ' is-active' : ''}`}
                aria-hidden={idx !== selected}
              >
                <picture>
                  <source type="image/avif" srcSet={cat.image.avif} sizes="(max-width: 900px) 92vw, 440px" />
                  <source type="image/webp" srcSet={cat.image.webp} sizes="(max-width: 900px) 92vw, 440px" />
                  <img
                    src={cat.image.fallback}
                    alt={cat.image.alt}
                    width={cat.image.width}
                    height={cat.image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            ))}
          </ArchFrame>
          <p className="t-caption home-menu__caption">
            Representative studio visuals &middot; {active.label}
          </p>
        </div>
      </div>
    </section>
  )
}

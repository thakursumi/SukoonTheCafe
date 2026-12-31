import { MENU_PDF_URL } from '../../data/routes'
import { ExternalLink } from '../ui/TextLink'

export function MenuHero({
  totalItems,
  totalCategories,
}: {
  totalItems: number
  totalCategories: number
}) {
  return (
    <section className="menu-hero surface-paper" aria-labelledby="menu-hero-title">
      <div className="wrap menu-hero__grid">
        <div className="menu-hero__copy">
          <span className="t-label menu-hero__eyebrow">Digital Café Menu &middot; QR Ready</span>
          <h1 id="menu-hero-title" className="menu-hero__title">
            Made with care.
            <br />
            <em>Served with Sukoon.</em>
          </h1>
          <p className="menu-hero__lead">
            Browse all {totalItems} items across {totalCategories} categories with clear INR prices — straight from the official Sukoon The Cafe menu.
          </p>
          <div className="menu-hero__actions">
            <a href="#menu-explorer" className="sk-btn sk-btn--primary">
              <span>Browse Menu</span>
              <span aria-hidden="true">↓</span>
            </a>
            <ExternalLink href={MENU_PDF_URL} className="sk-btn sk-btn--outline menu-hero__pdf">
              View Full PDF (8 MB)
            </ExternalLink>
          </div>
          <p className="menu-hero__note t-caption">
            Taxes &amp; local availability may vary &mdash; please confirm with your café. Starred items (★) appear starred in the printed menu PDF.
          </p>
        </div>

        <div className="menu-hero__visual" aria-label="Representative menu visuals">
          <figure className="menu-hero__card menu-hero__card--primary">
            <picture>
              <source
                type="image/avif"
                srcSet="/media/hero-cup-mobile-540.avif 540w, /media/hero-cup-mobile-756.avif 756w"
                sizes="(max-width: 720px) 46vw, 260px"
              />
              <img
                src="/media/hero-cup-mobile-756.webp"
                alt="Representative studio visual of a speckled ceramic latte cup"
                width={756}
                height={756}
                fetchPriority="high"
                decoding="sync"
              />
            </picture>
          </figure>
          <figure className="menu-hero__card menu-hero__card--secondary">
            <picture>
              <source
                type="image/avif"
                srcSet="/media/food/margherita-pizza-480.avif 480w, /media/food/margherita-pizza-760.avif 760w"
                sizes="(max-width: 720px) 40vw, 210px"
              />
              <img
                src="/media/food/margherita-pizza-760.webp"
                alt="Representative studio visual of wood-fired Margherita pizza"
                width={760}
                height={950}
                loading="eager"
                decoding="async"
              />
            </picture>
          </figure>
          <figure className="menu-hero__card menu-hero__card--accent">
            <picture>
              <source
                type="image/avif"
                srcSet="/media/desserts/brownie-sundae-480.avif 480w, /media/desserts/brownie-sundae-760.avif 760w"
                sizes="(max-width: 720px) 38vw, 190px"
              />
              <img
                src="/media/desserts/brownie-sundae-760.webp"
                alt="Representative studio visual of warm brownie topped with vanilla bean ice cream"
                width={760}
                height={950}
                loading="eager"
                decoding="async"
              />
            </picture>
          </figure>
        </div>
      </div>
    </section>
  )
}

import { useMemo, useRef, useState, type CSSProperties } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { GalleryImage } from '../../shared/types'
import {
  AUTHENTIC_GALLERY_COUNT,
  GALLERY_CATEGORIES,
  GALLERY_ENTRIES,
  type GalleryCategoryKey,
  type GalleryEntry,
} from '../data/gallery'
import { routes } from '../data/routes'
import { useReveal } from '../lib/useReveal'
import { GalleryLightbox } from '../components/gallery/GalleryLightbox'
import { ButtonLink, ExternalButtonLink } from '../components/ui/Button'
import { Divider } from '../components/ui/Divider'
import '../gallery.css'

function GalleryCard({
  entry,
  index,
  isFiltered,
  onOpen,
  triggerRef,
}: {
  entry: GalleryEntry
  index: number
  isFiltered: boolean
  onOpen: () => void
  triggerRef: (el: HTMLButtonElement | null) => void
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.02, rootMargin: '0px 0px 40px 0px' })
  const revealImmediately = index < 2

  const sizes =
    entry.spanClass === 'wide' && !isFiltered
      ? '(max-width: 720px) 94vw, 66vw'
      : '(max-width: 720px) 94vw, (max-width: 1024px) 46vw, 32vw'

  return (
    <figure
      ref={ref}
      className={[
        'gal-card',
        !isFiltered ? `gal-card--${entry.spanClass}` : 'gal-card--filtered',
        revealImmediately ? '' : 'motion-rise',
        revealImmediately || visible ? 'is-visible' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ '--stagger-index': Math.min(index % 4, 3) } as CSSProperties}
    >
      <button
        type="button"
        ref={triggerRef}
        className="gal-card__trigger"
        onClick={onOpen}
        aria-label={`Open fullscreen: ${entry.title} (${entry.provenanceLabel})`}
      >
        <span className={`gal-card__frame gal-card__frame--${entry.ratio}${loaded ? ' is-loaded' : ''}`}>
          {failed ? (
            <span className="gal-card__fallback t-caption">{entry.title}</span>
          ) : (
            <picture>
              {entry.avifSrcSet ? (
                <source type="image/avif" srcSet={entry.avifSrcSet} sizes={sizes} />
              ) : (
                entry.avifSrc && <source type="image/avif" srcSet={entry.avifSrc} />
              )}
              {entry.webpSrcSet && (
                <source type="image/webp" srcSet={entry.webpSrcSet} sizes={sizes} />
              )}
              <img
                src={entry.src}
                alt={entry.alt}
                width={entry.width}
                height={entry.height}
                loading={index < 4 ? 'eager' : 'lazy'}
                decoding={index < 2 ? 'sync' : 'async'}
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
                ref={el => {
                  if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true)
                }}
              />
            </picture>
          )}
          <span className="gal-card__expand" aria-hidden="true">↗</span>
        </span>
      </button>

      <figcaption className="gal-card__meta">
        <div className="gal-card__head">
          <span className="gal-card__title">{entry.title}</span>
          <span className={`gal-badge gal-badge--${entry.provenance}`}>
            {entry.provenanceLabel}
          </span>
        </div>
        <p className="gal-card__caption t-caption">{entry.caption}</p>
      </figcaption>
    </figure>
  )
}

export default function GalleryPage({
  instagram,
}: {
  photos?: GalleryImage[]
  instagram?: string
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory: GalleryCategoryKey = (() => {
    const raw = searchParams.get('category')
    return GALLERY_CATEGORIES.some(c => c.key === raw) ? (raw as GalleryCategoryKey) : 'all'
  })()

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const lastIndexRef = useRef<number | null>(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ENTRIES
    return GALLERY_ENTRIES.filter(entry => entry.category === activeCategory)
  }, [activeCategory])

  function handleSelectCategory(key: GalleryCategoryKey) {
    setLightboxIndex(null)
    const next = new URLSearchParams(searchParams)
    if (key === 'all') next.delete('category')
    else next.set('category', key)
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  function handleOpen(index: number) {
    lastIndexRef.current = index
    setLightboxIndex(index)
  }

  function handleClose() {
    setLightboxIndex(null)
    const restore = lastIndexRef.current
    if (restore !== null) {
      window.requestAnimationFrame(() => triggerRefs.current[restore]?.focus())
    }
  }

  return (
    <div className="gal-page">
      {/* 01. Compact Editorial Gallery Hero */}
      <section className="gal-hero surface-paper" aria-labelledby="gallery-title">
        <div className="wrap gal-hero__inner">
          <div className="gal-hero__copy">
            <span className="t-label gal-eyebrow">Visual Journal &middot; Sukoon The Cafe</span>
            <h1 id="gallery-title" className="gal-hero__title">Inside Sukoon</h1>
            <p className="gal-hero__lead">
              Small moments. Warm corners. A place to feel at ease.
            </p>
            <p className="gal-hero__note t-caption">
              Featuring <strong>{AUTHENTIC_GALLERY_COUNT} authentic café photographs</strong> alongside clearly labeled representative studio coffee, food &amp; dessert visuals and editorial art. Branch-attributed galleries for Kanker, Raipur, Bhilai &amp; Jagdalpur will follow owner photography confirmation.
            </p>
          </div>

          <div className="gal-hero__preview" aria-hidden="true">
            <picture>
              <source type="image/avif" srcSet="/media/window-seating.avif" />
              <img
                src="/media/window-seating.webp"
                alt=""
                width={748}
                height={1024}
                fetchPriority="high"
                decoding="sync"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* 02. Sticky Category Filter Rail */}
      <div className="gal-filter-bar">
        <div className="wrap gal-filter-bar__inner">
          <nav className="gal-filters" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map(cat => {
              const count =
                cat.key === 'all'
                  ? GALLERY_ENTRIES.length
                  : GALLERY_ENTRIES.filter(e => e.category === cat.key).length
              const active = activeCategory === cat.key
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={active ? 'gal-filter-pill is-active' : 'gal-filter-pill'}
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(cat.key)}
                >
                  <span>{cat.label}</span>
                  <span className="gal-filter-count">{count}</span>
                </button>
              )
            })}
          </nav>

          <span className="gal-count t-caption" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'plate' : 'plates'}
          </span>
        </div>
      </div>

      {/* 03. Curated Asymmetrical Masonry Gallery */}
      <section className="gal-canvas surface-warm" aria-label="Curated gallery photographs">
        <div className="wrap">
          <div className={activeCategory === 'all' ? 'gal-grid gal-grid--editorial' : 'gal-grid gal-grid--filtered'}>
            {filtered.map((entry, idx) => (
              <GalleryCard
                key={entry.id}
                entry={entry}
                index={idx}
                isFiltered={activeCategory !== 'all'}
                onOpen={() => handleOpen(idx)}
                triggerRef={el => {
                  triggerRefs.current[idx] = el
                }}
              />
            ))}
          </div>

          <div className="gal-provenance-note">
            <Divider variant="bean" />
            <p className="t-caption">
              <strong>Authenticity notice:</strong> Photographs tagged <em>Authentic Sukoon</em> depict real Sukoon spaces. Visuals tagged <em>Studio visual</em> or <em>Editorial art</em> are representative creative assets and are never attributed to a specific café branch.
            </p>
          </div>
        </div>
      </section>

      {/* 04. Tasteful Instagram Link Band (No Fake Feeds or Counts) */}
      {instagram && (
        <section className="gal-community surface-espresso" aria-labelledby="gal-social-title">
          <div className="wrap gal-community__inner">
            <div>
              <span className="t-label gal-eyebrow gal-eyebrow--inverse">Community &middot; @sukoonthecafeindia</span>
              <h2 id="gal-social-title" className="gal-community__title">
                &ldquo;let coffee connect us.&rdquo;
              </h2>
              <p className="gal-community__lead">
                See everyday café updates and moments directly on our official Instagram page.
              </p>
            </div>
            <ExternalButtonLink href={instagram} variant="secondary">
              Follow on Instagram
            </ExternalButtonLink>
          </div>
        </section>
      )}

      {/* 05. Closing CTA Band */}
      <section className="gal-closing surface-paper" aria-labelledby="gal-closing-title">
        <div className="wrap gal-closing__inner">
          <h2 id="gal-closing-title" className="gal-closing__title">
            Come find your little corner of&nbsp;<em>Sukoon.</em>
          </h2>
          <div className="gal-closing__actions">
            <ButtonLink to={routes.outlets} variant="primary">
              <span>Find a Café</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </ButtonLink>
            <ButtonLink to={routes.menu} variant="outline" className="gal-outline-btn">
              <span>Explore Menu</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onChangeIndex={index => {
          lastIndexRef.current = index
          setLightboxIndex(index)
        }}
        onClose={handleClose}
      />
    </div>
  )
}

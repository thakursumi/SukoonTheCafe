import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { MenuItem } from '../../shared/types'
import {
  DIGITAL_MENU_ITEMS,
  MENU_CATEGORIES,
  formatINR,
  getCategoryById,
  type DigitalMenuItem,
  type MenuGroup,
  type OutletFilterKey,
} from '../data/digitalMenu'
import { MENU_PDF_URL, routes } from '../data/routes'
import { MenuHero } from '../components/menu/MenuHero'
import {
  MenuCategoryRail,
  MenuToolbar,
  type PriceBand,
  type SortOption,
} from '../components/menu/MenuToolbar'
import { MenuProductCard } from '../components/menu/MenuProductCard'
import { MenuItemModal } from '../components/menu/MenuItemModal'
import { Button, ButtonLink } from '../components/ui/Button'
import { ExternalLink } from '../components/ui/TextLink'

function matchesPriceBand(item: DigitalMenuItem, band: PriceBand): boolean {
  const rupees = item.priceInPaise / 100
  if (band === 'under-150') return rupees < 150
  if (band === '150-200') return rupees >= 150 && rupees <= 200
  if (band === 'over-200') return rupees > 200
  return true
}

export default function MenuPage(_props: { items: MenuItem[] }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [group, setGroup] = useState<'all' | MenuGroup>(() => {
    const raw = searchParams.get('group')
    return raw === 'beverages' || raw === 'food' || raw === 'desserts' ? raw : 'all'
  })
  const [starredOnly, setStarredOnly] = useState(() => searchParams.get('starred') === '1')
  const [priceBand, setPriceBand] = useState<PriceBand>('all')
  const [sort, setSort] = useState<SortOption>('menu')
  const [outletKey, setOutletKey] = useState<OutletFilterKey>('common')
  const [activeCategoryId, setActiveCategoryId] = useState(MENU_CATEGORIES[0].id)
  const [selectedItem, setSelectedItem] = useState<DigitalMenuItem | null>(null)
  const [pdfOpen, setPdfOpen] = useState(false)

  const returnFocusRef = useRef<HTMLButtonElement | null>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const resultsTopRef = useRef<HTMLDivElement>(null)
  const manualJumpLockUntil = useRef<number>(0)

  // Sync shareable QR URL params (?q, ?group, ?starred)
  useEffect(() => {
    const next = new URLSearchParams(searchParams)
    if (query.trim()) next.set('q', query.trim())
    else next.delete('q')
    if (group !== 'all') next.set('group', group)
    else next.delete('group')
    if (starredOnly) next.set('starred', '1')
    else next.delete('starred')
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true, preventScrollReset: true })
    }
  }, [query, group, starredOnly, searchParams, setSearchParams])

  const filteredItems = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const base = DIGITAL_MENU_ITEMS.filter(item => {
      if (group !== 'all' && item.group !== group) return false
      if (starredOnly && !item.starred) return false
      if (!matchesPriceBand(item, priceBand)) return false
      if (outletKey !== 'common' && item.outletKeys && !item.outletKeys.includes(outletKey)) return false
      if (!needle) return true
      const cat = getCategoryById(item.categoryId)
      const haystack = `${item.name} ${cat?.label ?? ''} ${cat?.summary ?? ''} ${item.group}`.toLowerCase()
      return haystack.includes(needle)
    })

    if (sort === 'price-asc') return [...base].sort((a, b) => a.priceInPaise - b.priceInPaise)
    if (sort === 'price-desc') return [...base].sort((a, b) => b.priceInPaise - a.priceInPaise)
    if (sort === 'name-asc') return [...base].sort((a, b) => a.name.localeCompare(b.name))
    return base
  }, [query, group, starredOnly, priceBand, outletKey, sort])

  const groupedCategories = useMemo(() => {
    return MENU_CATEGORIES.map(category => ({
      category,
      items: filteredItems.filter(item => item.categoryId === category.id),
    })).filter(entry => entry.items.length > 0)
  }, [filteredItems])

  const visibleCategories = useMemo(
    () => groupedCategories.map(entry => entry.category),
    [groupedCategories],
  )

  // Keep user viewing results when search/filters change while scrolled down
  const ensureResultsVisible = () => {
    const node = resultsTopRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    if (rect.top < 0) {
      node.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }

  // Track active category chip during scrolling (menu order mode)
  useEffect(() => {
    if (sort !== 'menu' || !visibleCategories.length || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      entries => {
        if (Date.now() < manualJumpLockUntil.current) return
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-category-id')
          if (id) setActiveCategoryId(id)
        }
      },
      { rootMargin: '-140px 0px -65% 0px', threshold: 0.01 },
    )
    visibleCategories.forEach(cat => {
      const node = sectionRefs.current[cat.id]
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [visibleCategories, sort])

  function handleJumpCategory(categoryId: string) {
    manualJumpLockUntil.current = Date.now() + 750
    setActiveCategoryId(categoryId)
    const node = sectionRefs.current[categoryId]
    if (!node) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
  }

  function handleSelectItem(item: DigitalMenuItem, trigger: HTMLButtonElement) {
    returnFocusRef.current = trigger
    setSelectedItem(item)
  }

  function handleCloseModal() {
    setSelectedItem(null)
    window.requestAnimationFrame(() => {
      returnFocusRef.current?.focus()
    })
  }

  function handleReset() {
    setQuery('')
    setGroup('all')
    setStarredOnly(false)
    setPriceBand('all')
    setSort('menu')
    setOutletKey('common')
    ensureResultsVisible()
  }

  const hasActiveFilters = Boolean(
    query.trim() || group !== 'all' || starredOnly || priceBand !== 'all' || sort !== 'menu' || outletKey !== 'common',
  )

  return (
    <div className="dm-page">
      <MenuHero totalItems={DIGITAL_MENU_ITEMS.length} totalCategories={MENU_CATEGORIES.length} />

      <MenuToolbar
        query={query}
        onQueryChange={value => {
          setQuery(value)
          ensureResultsVisible()
        }}
        group={group}
        onGroupChange={value => {
          setGroup(value)
          ensureResultsVisible()
        }}
        starredOnly={starredOnly}
        onStarredToggle={() => {
          setStarredOnly(prev => !prev)
          ensureResultsVisible()
        }}
        priceBand={priceBand}
        onPriceBandChange={value => {
          setPriceBand(value)
          ensureResultsVisible()
        }}
        sort={sort}
        onSortChange={value => {
          setSort(value)
          ensureResultsVisible()
        }}
        outletKey={outletKey}
        onOutletChange={value => {
          setOutletKey(value)
          ensureResultsVisible()
        }}
        resultCount={filteredItems.length}
        totalCount={DIGITAL_MENU_ITEMS.length}
        hasActiveFilters={hasActiveFilters}
        onReset={handleReset}
      />

      {sort === 'menu' && (
        <MenuCategoryRail
          visibleCategories={visibleCategories}
          activeCategoryId={activeCategoryId}
          onJumpCategory={handleJumpCategory}
        />
      )}

      {outletKey !== 'common' && (
        <div className="wrap dm-outlet-notice">
          <p className="t-caption">
            Showing the shared Sukoon menu PDF for <strong>{outletKey[0].toUpperCase() + outletKey.slice(1)}</strong>. Outlet-specific pricing and availability are not yet verified separately &mdash; please confirm in café.
          </p>
        </div>
      )}

      <div className="wrap dm-body" ref={resultsTopRef}>
        {filteredItems.length === 0 ? (
          <div className="dm-empty">
            <h2>No menu items matched</h2>
            <p className="t-body">
              Try another search term or clear your active filters to browse all {DIGITAL_MENU_ITEMS.length} items.
            </p>
            <Button variant="primary" onClick={handleReset}>Reset search &amp; filters</Button>
          </div>
        ) : sort === 'menu' ? (
          groupedCategories.map(({ category, items }) => (
            <section
              key={category.id}
              id={`category-${category.id}`}
              data-category-id={category.id}
              ref={el => {
                sectionRefs.current[category.id] = el
              }}
              className="dm-section"
              aria-labelledby={`heading-${category.id}`}
            >
              <header className="dm-section__head">
                <div className="dm-section__head-copy">
                  <span className="t-label dm-section__group">
                    {category.group} &middot; PDF p.{category.pdfPage}
                  </span>
                  <h2 id={`heading-${category.id}`} className="dm-section__title">{category.label}</h2>
                  <p className="dm-section__summary t-body-sm">{category.summary}</p>
                  {category.addOns && category.addOns.length > 0 && (
                    <p className="dm-section__addons t-caption">
                      <span className="dm-addon-label">Add-ons:</span>
                      {category.addOns.map(a => (
                        <span key={a.name} className="dm-addon-item">
                          {a.name}&nbsp;(+{formatINR(a.priceInPaise)})
                        </span>
                      ))}
                    </p>
                  )}
                </div>

                {category.visual && (
                  <figure className="dm-section__thumb">
                    <picture>
                      <source type="image/avif" srcSet={category.visual.avifSrcSet} sizes="(max-width: 600px) 84px, 180px" />
                      <source type="image/webp" srcSet={category.visual.webpSrcSet} sizes="(max-width: 600px) 84px, 180px" />
                      <img
                        src={category.visual.fallback}
                        alt={category.visual.alt}
                        width={category.visual.width}
                        height={category.visual.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                    <figcaption className="t-caption">{category.visual.caption}</figcaption>
                  </figure>
                )}
              </header>

              <div className="dm-grid">
                {items.map(item => (
                  <MenuProductCard
                    key={item.id}
                    item={item}
                    category={category}
                    onSelect={handleSelectItem}
                  />
                ))}
              </div>
            </section>
          ))
        ) : (
          <section className="dm-section" aria-label="Sorted menu results">
            <div className="dm-grid">
              {filteredItems.map(item => (
                <MenuProductCard
                  key={item.id}
                  item={item}
                  category={getCategoryById(item.categoryId)}
                  onSelect={handleSelectItem}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Preserved Secondary Official PDF Viewer */}
      <section className="surface-warm dm-pdf-band" aria-labelledby="pdf-menu-title">
        <div className="wrap dm-pdf-band__inner">
          <div>
            <span className="t-label home-eyebrow">Official Printed Copy</span>
            <h2 id="pdf-menu-title" className="dm-pdf-band__title">Prefer the full PDF menu?</h2>
            <p className="t-body-sm dm-pdf-band__note">
              All {DIGITAL_MENU_ITEMS.length} digital items above match the 10-page Sukoon menu PDF. Open or download it anytime.
            </p>
          </div>
          <div className="dm-pdf-band__actions">
            <ExternalLink href={MENU_PDF_URL} className="sk-btn sk-btn--primary">
              View Full PDF
            </ExternalLink>
            <a href={MENU_PDF_URL} download="sukoon-the-cafe-menu.pdf" className="sk-btn sk-btn--outline">
              Download PDF (8 MB)
            </a>
            <ButtonLink to={routes.outlets} variant="ghost">
              Find a Café ↗
            </ButtonLink>
          </div>

          <details
            className="dm-pdf-details"
            open={pdfOpen}
            onToggle={event => setPdfOpen(event.currentTarget.open)}
          >
            <summary>Read embedded PDF preview here</summary>
            {pdfOpen && (
              <iframe
                title="Full Sukoon café menu PDF"
                src={MENU_PDF_URL}
              />
            )}
          </details>
        </div>
      </section>

      <MenuItemModal
        item={selectedItem}
        category={selectedItem ? getCategoryById(selectedItem.categoryId) : undefined}
        onClose={handleCloseModal}
      />
    </div>
  )
}

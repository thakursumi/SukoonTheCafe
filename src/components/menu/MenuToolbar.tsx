import { useEffect, useRef } from 'react'
import { getScrollBehavior } from '../../lib/motion'
import {
  MENU_GROUPS,
  OUTLET_MENU_OPTIONS,
  type DigitalMenuCategory,
  type MenuGroup,
  type OutletFilterKey,
} from '../../data/digitalMenu'

export type PriceBand = 'all' | 'under-150' | '150-200' | 'over-200'
export type SortOption = 'menu' | 'price-asc' | 'price-desc' | 'name-asc'

export function MenuToolbar({
  query,
  onQueryChange,
  group,
  onGroupChange,
  starredOnly,
  onStarredToggle,
  priceBand,
  onPriceBandChange,
  sort,
  onSortChange,
  outletKey,
  onOutletChange,
  resultCount,
  totalCount,
  hasActiveFilters,
  onReset,
}: {
  query: string
  onQueryChange: (value: string) => void
  group: 'all' | MenuGroup
  onGroupChange: (value: 'all' | MenuGroup) => void
  starredOnly: boolean
  onStarredToggle: () => void
  priceBand: PriceBand
  onPriceBandChange: (value: PriceBand) => void
  sort: SortOption
  onSortChange: (value: SortOption) => void
  outletKey: OutletFilterKey
  onOutletChange: (value: OutletFilterKey) => void
  resultCount: number
  totalCount: number
  hasActiveFilters: boolean
  onReset: () => void
}) {
  return (
    <div className="dm-controls" id="menu-explorer">
      <div className="wrap dm-controls__inner">
        <div className="dm-search-row">
          <div className="sk-search dm-search">
            <label htmlFor="menu-search-input" className="sr-only">
              Search menu items or categories
            </label>
            <svg className="sk-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              id="menu-search-input"
              name="menu-search"
              type="search"
              className="sk-field__control dm-search__input"
              placeholder="Search menu items…"
              value={query}
              onChange={event => onQueryChange(event.target.value)}
            />
            {query && (
              <button
                type="button"
                className="sk-search__clear"
                aria-label="Clear search"
                onClick={() => onQueryChange('')}
              >
                ×
              </button>
            )}
          </div>

          <div className="dm-selects">
            <label className="dm-select-wrap" htmlFor="menu-price-filter">
              <span className="sr-only">Filter by price range</span>
              <select
                id="menu-price-filter"
                name="price"
                className="dm-select"
                value={priceBand}
                onChange={event => onPriceBandChange(event.target.value as PriceBand)}
              >
                <option value="all">All prices</option>
                <option value="under-150">Under ₹150</option>
                <option value="150-200">₹150 – ₹200</option>
                <option value="over-200">Over ₹200</option>
              </select>
            </label>

            <label className="dm-select-wrap" htmlFor="menu-sort-order">
              <span className="sr-only">Sort menu items</span>
              <select
                id="menu-sort-order"
                name="sort"
                className="dm-select"
                value={sort}
                onChange={event => onSortChange(event.target.value as SortOption)}
              >
                <option value="menu">Menu order</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
            </label>

            <label className="dm-select-wrap dm-select-wrap--outlet" htmlFor="menu-outlet-select">
              <span className="sr-only">Select café outlet</span>
              <select
                id="menu-outlet-select"
                name="outlet"
                className="dm-select"
                value={outletKey}
                onChange={event => onOutletChange(event.target.value as OutletFilterKey)}
              >
                {OUTLET_MENU_OPTIONS.map(option => (
                  <option key={option.key} value={option.key}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="dm-filter-row">
          <div className="sk-filter-bar" role="group" aria-label="Menu group filters">
            {MENU_GROUPS.map(item => (
              <button
                key={item.key}
                type="button"
                className="sk-filter-chip"
                aria-pressed={group === item.key}
                onClick={() => onGroupChange(item.key)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="sk-filter-chip dm-chip-star"
              aria-pressed={starredOnly}
              onClick={onStarredToggle}
            >
              <span aria-hidden="true">★</span>&nbsp;Starred
            </button>
          </div>

          <div className="dm-status" aria-live="polite">
            <span className="t-caption">
              Showing <strong>{resultCount}</strong> of {totalCount}
            </span>
            {hasActiveFilters && (
              <button type="button" className="dm-reset" onClick={onReset}>
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function MenuCategoryRail({
  visibleCategories,
  activeCategoryId,
  onJumpCategory,
}: {
  visibleCategories: readonly DigitalMenuCategory[]
  activeCategoryId: string
  onJumpCategory: (categoryId: string) => void
}) {
  const railRef = useRef<HTMLElement>(null)
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const didMountRef = useRef(false)

  useEffect(() => {
    const rail = railRef.current
    const activeEl = pillRefs.current[activeCategoryId]
    if (!rail || !activeEl) return
    // Never call scrollIntoView on mount — it scrolls the entire page vertically to the rail.
    if (!didMountRef.current) {
      didMountRef.current = true
      return
    }
    const targetLeft =
      activeEl.offsetLeft - rail.clientWidth / 2 + activeEl.offsetWidth / 2
    rail.scrollTo({ left: Math.max(0, targetLeft), behavior: getScrollBehavior() })
  }, [activeCategoryId])

  if (visibleCategories.length <= 1) return null

  return (
    <div className="dm-rail-bar">
      <div className="wrap dm-rail-bar__inner">
        <a href="#menu-explorer" className="dm-rail-filter-link" aria-label="Jump to search and filters">
          Search
        </a>
        <nav ref={railRef} className="dm-cat-rail" aria-label="Jump to menu category">
          {visibleCategories.map(cat => (
            <button
              key={cat.id}
              type="button"
              ref={el => {
                pillRefs.current[cat.id] = el
              }}
              className={cat.id === activeCategoryId ? 'dm-cat-pill is-active' : 'dm-cat-pill'}
              aria-current={cat.id === activeCategoryId ? 'true' : undefined}
              onClick={() => onJumpCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Outlet } from '../../shared/types'
import {
  OUTLETS,
  formatCoords,
  formatDistanceKm,
  getOutletOpenStatus,
  haversineKm,
  mergeCmsOutlet,
  type EnrichedOutlet,
} from '../data/outlets'
import { routes } from '../data/routes'
import { Button, ButtonLink } from '../components/ui/Button'
import { ExternalLink } from '../components/ui/TextLink'

type GeoState =
  | { status: 'idle' }
  | { status: 'asking' }
  | { status: 'granted'; lat: number; lng: number }
  | { status: 'error'; message: string }

export default function LocateUsPage({ outlets = [] }: { outlets?: Outlet[] }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [cityFilter, setCityFilter] = useState<string>(() => searchParams.get('city')?.toLowerCase() ?? 'all')
  const [selectedSlug, setSelectedSlug] = useState<string>(
    () => searchParams.get('city')?.toLowerCase() || OUTLETS[0].slug,
  )
  const [showGeoPrompt, setShowGeoPrompt] = useState(false)
  const [geo, setGeo] = useState<GeoState>({ status: 'idle' })
  const [shareMsg, setShareMsg] = useState('')
  const [mapLoaded, setMapLoaded] = useState(false)

  const mergedOutlets: EnrichedOutlet[] = useMemo(
    () => OUTLETS.map(base => mergeCmsOutlet(base, outlets.find(o => o.key === base.slug))),
    [outlets],
  )

  useEffect(() => {
    const paramCity = searchParams.get('city')?.toLowerCase()
    if (paramCity && mergedOutlets.some(o => o.slug === paramCity)) {
      setSelectedSlug(paramCity)
      setCityFilter(paramCity)
    }
  }, [searchParams, mergedOutlets])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const list = mergedOutlets
      .filter(outlet => {
        if (cityFilter !== 'all' && outlet.slug !== cityFilter) return false
        if (!needle) return true
        return `${outlet.name} ${outlet.city} ${outlet.state} ${outlet.address ?? ''}`
          .toLowerCase()
          .includes(needle)
      })
      .map(outlet => ({
        outlet,
        distanceKm:
          geo.status === 'granted'
            ? haversineKm(geo.lat, geo.lng, outlet.lat, outlet.lng)
            : null,
      }))

    if (geo.status === 'granted') {
      return [...list].sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
    }
    return list
  }, [mergedOutlets, query, cityFilter, geo])

  const selectedOutlet =
    filtered.find(entry => entry.outlet.slug === selectedSlug)?.outlet ??
    filtered[0]?.outlet ??
    mergedOutlets[0]

  useEffect(() => {
    setMapLoaded(false)
  }, [selectedOutlet?.slug])

  function handleSelectOutlet(slug: string) {
    setSelectedSlug(slug)
    const next = new URLSearchParams(searchParams)
    next.set('city', slug)
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  function handleCityFilter(slug: string) {
    setCityFilter(slug)
    if (slug !== 'all') setSelectedSlug(slug)
    const next = new URLSearchParams(searchParams)
    if (slug === 'all') next.delete('city')
    else next.set('city', slug)
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  function handleReset() {
    setQuery('')
    setCityFilter('all')
    setGeo({ status: 'idle' })
    setShowGeoPrompt(false)
    setSearchParams({}, { replace: true, preventScrollReset: true })
  }

  function requestNearestOutlet() {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeo({ status: 'error', message: 'Location is unavailable in this browser. Pick a city manually below.' })
      return
    }
    setGeo({ status: 'asking' })
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords
        setGeo({ status: 'granted', lat: latitude, lng: longitude })
        setCityFilter('all')
        setQuery('')
        setShowGeoPrompt(false)
        const nearest = [...mergedOutlets].sort(
          (a, b) =>
            haversineKm(latitude, longitude, a.lat, a.lng) -
            haversineKm(latitude, longitude, b.lat, b.lng),
        )[0]
        if (nearest) setSelectedSlug(nearest.slug)
      },
      err => {
        const msg =
          err.code === err.PERMISSION_DENIED
            ? 'Location access was declined. You can still browse all four Chhattisgarh cafés below.'
            : 'Could not determine your location right now. Choose a city manually below.'
        setGeo({ status: 'error', message: msg })
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120_000 },
    )
  }

  async function handleShare(outlet: EnrichedOutlet) {
    const url = `${window.location.origin}/locate-us/${outlet.slug}/`
    try {
      if (navigator.share) {
        await navigator.share({ title: outlet.name, text: `Find ${outlet.name}`, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setShareMsg(`Copied link for ${outlet.city}`)
      window.setTimeout(() => setShareMsg(''), 2500)
    } catch {
      setShareMsg(`Share URL: ${url}`)
      window.setTimeout(() => setShareMsg(''), 3500)
    }
  }

  return (
    <div className="loc-page">
      {/* 01. Compact Location Hero */}
      <section className="loc-hero surface-paper" aria-labelledby="locate-title">
        <div className="wrap loc-hero__grid">
          <div className="loc-hero__copy">
            <span className="t-label loc-eyebrow">Four Cafés Across Chhattisgarh</span>
            <h1 id="locate-title" className="loc-hero__title">
              Find your moment of&nbsp;<em>Sukoon.</em>
            </h1>
            <p className="loc-hero__lead">
              Verified Google Maps locations across Kanker, Raipur, Bhilai, and Jagdalpur. Street addresses, phone numbers, and daily hours are being confirmed with each branch.
            </p>
          </div>

          <div className="loc-hero__photo" aria-hidden="true">
            <picture>
              <source type="image/avif" srcSet="/media/storefront.avif" />
              <img
                src="/media/storefront.webp"
                alt=""
                width={666}
                height={1024}
                fetchPriority="high"
                decoding="sync"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* 02. Search, City Filter & Explicit Geolocation Control */}
      <section className="loc-controls surface-light" aria-label="Filter Sukoon cafés">
        <div className="wrap loc-controls__inner">
          <div className="loc-search-row">
            <div className="sk-search">
              <label htmlFor="outlet-search-input" className="sr-only">
                Search cafés by city or name
              </label>
              <svg className="sk-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                id="outlet-search-input"
                name="outlet-search"
                type="search"
                className="sk-field__control loc-search-input"
                placeholder="Search city or café…"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              {query && (
                <button type="button" className="sk-search__clear" aria-label="Clear search" onClick={() => setQuery('')}>
                  ×
                </button>
              )}
            </div>

            <Button
              variant="outline"
              className="loc-geo-btn"
              onClick={() => setShowGeoPrompt(prev => !prev)}
            >
              {geo.status === 'granted' ? 'Nearest café active' : 'Find nearest café'}
            </Button>
          </div>

          {showGeoPrompt && geo.status !== 'granted' && (
            <div className="loc-geo-notice" role="region" aria-label="Location permission explanation">
              <p className="t-body-sm">
                We use your device location <strong>only in your browser</strong> to sort Kanker, Raipur, Bhilai, and Jagdalpur by distance. Nothing is stored or sent to any server.
              </p>
              <div className="loc-geo-notice__actions">
                <Button
                  variant="primary"
                  size="sm"
                  loading={geo.status === 'asking'}
                  onClick={requestNearestOutlet}
                >
                  Allow location &amp; sort
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowGeoPrompt(false)}>
                  Not now
                </Button>
              </div>
            </div>
          )}

          {geo.status === 'error' && (
            <p className="loc-geo-msg t-caption" role="status">{geo.message}</p>
          )}

          <div className="loc-filter-row">
            <div className="sk-filter-bar" role="group" aria-label="City filter">
              <button
                type="button"
                className="sk-filter-chip"
                aria-pressed={cityFilter === 'all'}
                onClick={() => handleCityFilter('all')}
              >
                All Locations
              </button>
              {mergedOutlets.map(o => (
                <button
                  key={o.slug}
                  type="button"
                  className="sk-filter-chip"
                  aria-pressed={cityFilter === o.slug}
                  onClick={() => handleCityFilter(o.slug)}
                >
                  {o.city}
                </button>
              ))}
            </div>

            <div className="loc-status" aria-live="polite">
              <span className="t-caption">
                Showing <strong>{filtered.length}</strong> of {mergedOutlets.length}
              </span>
              {(query || cityFilter !== 'all' || geo.status === 'granted') && (
                <button type="button" className="dm-reset" onClick={handleReset}>Reset</button>
              )}
            </div>
          </div>

          {shareMsg && <p className="loc-share-toast t-caption" role="status">{shareMsg}</p>}
        </div>
      </section>

      {/* 03. Synchronized Outlet List + Single Lazy Google Maps Panel */}
      <section className="loc-main surface-warm" aria-label="Sukoon café locations and map">
        <div className="wrap loc-split">
          <div className="loc-list">
            {filtered.length === 0 ? (
              <div className="loc-empty">
                <h2>No cafés matched</h2>
                <p className="t-body-sm">Clear your search to view Kanker, Raipur, Bhilai, and Jagdalpur.</p>
                <Button variant="primary" onClick={handleReset}>View All Locations</Button>
              </div>
            ) : (
              filtered.map(({ outlet, distanceKm }, idx) => {
                const isSelected = outlet.slug === selectedOutlet.slug
                const openStatus = getOutletOpenStatus(outlet.schedule)
                return (
                  <article
                    key={outlet.id}
                    className={isSelected ? 'loc-card is-selected' : 'loc-card'}
                    onClick={() => handleSelectOutlet(outlet.slug)}
                  >
                    <div className="loc-card__top">
                      <span className="t-label loc-card__index">0{idx + 1} &middot; {outlet.state}</span>
                      {distanceKm !== null ? (
                        <span className="sk-badge sk-badge--olive">{formatDistanceKm(distanceKm)}</span>
                      ) : (
                        <span className="loc-card__coords">{formatCoords(outlet.lat, outlet.lng)}</span>
                      )}
                    </div>

                    <h2 className="loc-card__title">
                      <Link to={`/locate-us/${outlet.slug}/`} onClick={e => e.stopPropagation()}>
                        {outlet.city}
                      </Link>
                    </h2>

                    <p className="loc-card__address t-body-sm">
                      {outlet.address ?? `${outlet.city}, ${outlet.state}`}
                    </p>

                    {openStatus && (
                      <p className="loc-card__status t-caption">
                        <strong>{openStatus.label}</strong>
                      </p>
                    )}

                    {outlet.hoursText && (
                      <p className="loc-card__hours t-caption">{outlet.hoursText}</p>
                    )}

                    {!outlet.address && !outlet.hoursText && !outlet.phone && (
                      <p className="loc-card__pending t-caption">
                        Street address, phone &amp; opening hours pending confirmation &mdash; map pin verified.
                      </p>
                    )}

                    <div className="loc-card__actions" onClick={e => e.stopPropagation()}>
                      <Link to={`/locate-us/${outlet.slug}/`} className="sk-btn sk-btn--primary sk-btn--sm">
                        View Outlet
                      </Link>
                      <ExternalLink href={outlet.directionsUrl}>Directions</ExternalLink>
                      {outlet.phone && (
                        <a className="text-link" href={`tel:${outlet.phone}`}>Call</a>
                      )}
                      <button
                        type="button"
                        className="loc-share-btn"
                        onClick={() => handleShare(outlet)}
                        aria-label={`Share ${outlet.name}`}
                      >
                        Share
                      </button>
                    </div>
                  </article>
                )
              })
            )}
          </div>

          <aside className="loc-map-panel" aria-label={`Map for ${selectedOutlet.name}`}>
            <div className="loc-map-panel__head">
              <div>
                <span className="t-label loc-eyebrow">Selected Pin</span>
                <h2 className="loc-map-panel__title">{selectedOutlet.name}</h2>
                <p className="loc-map-panel__coords t-caption">{formatCoords(selectedOutlet.lat, selectedOutlet.lng)}</p>
              </div>
              <ExternalLink href={selectedOutlet.placeUrl} showArrow={false}>
                Open in Google Maps
              </ExternalLink>
            </div>

            <div className="loc-map-frame">
              {!mapLoaded && (
                <div className="loc-map-loading t-caption" aria-hidden="true">
                  Loading Google Maps pin for {selectedOutlet.city}…
                </div>
              )}
              <iframe
                key={selectedOutlet.slug}
                title={`Google Map showing ${selectedOutlet.name}`}
                src={selectedOutlet.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
              />
            </div>

            <div className="loc-map-panel__foot">
              <ExternalLink href={selectedOutlet.directionsUrl} className="sk-btn sk-btn--secondary sk-btn--sm">
                Get Directions
              </ExternalLink>
              <ButtonLink to={routes.menu} variant="outline" size="sm">
                Explore Menu
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

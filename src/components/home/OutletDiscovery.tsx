import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Outlet } from '../../../shared/types'
import { routes } from '../../data/routes'
import { useReveal } from '../../lib/useReveal'
import { ButtonLink } from '../ui/Button'
import { ExternalLink } from '../ui/TextLink'

function formatCoords(url?: string): string | null {
  if (!url) return null
  const match = url.match(/destination=([0-9.-]+),([0-9.-]+)/)
  if (!match) return null
  const lat = Number(match[1])
  const lng = Number(match[2])
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return `${lat.toFixed(3)}° N, ${lng.toFixed(3)}° E`
}

export function OutletDiscovery({ outlets }: { outlets: Outlet[] }) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 })
  const [openMapKey, setOpenMapKey] = useState<string>('')

  return (
    <section
      ref={ref}
      className="home-band home-outlets surface-espresso"
      aria-labelledby="outlets-title"
    >
      <div className="wrap">
        <div
          className={`home-outlets__header motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <div>
            <span className="t-label home-eyebrow home-eyebrow--inverse">Four cities across Chhattisgarh</span>
            <h2 id="outlets-title" className="home-section-title home-section-title--inverse">
              Find Your Sukoon
            </h2>
          </div>
          <div className="home-outlets__lead-col">
            <p className="home-outlets__lead">
              Step into the warmth of Sukoon in Kanker, Raipur, Bhilai, or Jagdalpur. Open directions directly on Google Maps or preview a café pin below.
            </p>
            <ButtonLink to={routes.outlets} variant="secondary">
              <span>Find a Café</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>

        {!outlets.length ? (
          <p className="t-body">Outlet information will be available here.</p>
        ) : (
          <div className="home-outlets__grid">
            {outlets.map((outlet, index) => {
              const mapOpen = openMapKey === outlet.key
              const coords = formatCoords(outlet.directions)
              return (
                <article
                  key={outlet.key}
                  className={`home-outlet-card motion-rise${visible ? ' is-visible' : ''}`}
                  style={{ '--stagger-index': Math.min(index + 1, 4) } as CSSProperties}
                >
                  <div className="home-outlet-card__top">
                    <span className="t-label home-outlet-card__index">0{index + 1}</span>
                    {coords && <span className="home-outlet-card__coords">{coords}</span>}
                  </div>

                  <h3 className="home-outlet-card__city">
                    <Link to={`${routes.outlets}${outlet.key}/`} className="home-outlet-card__city-link">
                      {outlet.city}
                    </Link>
                  </h3>

                  <p className="home-outlet-card__meta">
                    {outlet.address ?? 'Chhattisgarh'}
                    {outlet.hours ? ` · ${outlet.hours}` : ''}
                  </p>

                  {!outlet.address && !outlet.hours && !outlet.phone && (
                    <p className="home-outlet-card__pending t-caption">
                      Street address &amp; hours pending confirmation &mdash; map pin verified.
                    </p>
                  )}

                  {mapOpen && outlet.mapEmbed && (
                    <div className="home-outlet-card__map">
                      <iframe
                        title={`${outlet.city} Sukoon café map`}
                        src={outlet.mapEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}

                  <div className="home-outlet-card__actions">
                    {outlet.directions && (
                      <ExternalLink href={outlet.directions} className="home-outlet-card__action">
                        Directions
                      </ExternalLink>
                    )}
                    {outlet.placeUrl && (
                      <ExternalLink href={outlet.placeUrl} showArrow={false} className="home-outlet-card__action">
                        Google Maps
                      </ExternalLink>
                    )}
                    {outlet.mapEmbed && (
                      <button
                        type="button"
                        className="home-outlet-card__map-toggle"
                        aria-expanded={mapOpen}
                        onClick={() => setOpenMapKey(mapOpen ? '' : outlet.key)}
                      >
                        {mapOpen ? 'Hide map −' : 'Show map +'}
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

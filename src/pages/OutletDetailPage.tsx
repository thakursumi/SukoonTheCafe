import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Outlet } from '../../shared/types'
import {
  OUTLETS,
  formatCoords,
  getOutletBySlug,
  getOutletOpenStatus,
  mergeCmsOutlet,
} from '../data/outlets'
import { routes } from '../data/routes'
import { BRAND } from '../data/brand'
import { ButtonLink, ExternalButtonLink } from '../components/ui/Button'
import { InstagramIcon } from '../components/ui/SocialIcons'
import { ExternalLink } from '../components/ui/TextLink'
import { TestimonialSection } from '../components/trust/TestimonialSection'

export default function OutletDetailPage({
  outlets = [],
  instagram,
}: {
  outlets?: Outlet[]
  instagram?: string
}) {
  const { slug } = useParams()
  const base = getOutletBySlug(slug)
  const [shareNote, setShareNote] = useState('')
  const [mapLoaded, setMapLoaded] = useState(false)

  if (!base) {
    return (
      <section className="paper inner-page">
        <div className="wrap">
          <h1>Café location not found</h1>
          <p className="reading">
            We couldn&rsquo;t find a Sukoon branch matching that URL. Explore all four Chhattisgarh locations below.
          </p>
          <ButtonLink to={routes.outlets} variant="primary">
            View All Locations
          </ButtonLink>
        </div>
      </section>
    )
  }

  const outlet = mergeCmsOutlet(base, outlets.find(o => o.key === base.slug))
  const openStatus = getOutletOpenStatus(outlet.schedule)
  const others = OUTLETS.filter(o => o.slug !== outlet.slug)

  async function handleShare() {
    const url = `${window.location.origin}/locate-us/${outlet.slug}/`
    try {
      if (navigator.share) {
        await navigator.share({ title: outlet.name, text: `Visit ${outlet.name}`, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setShareNote('Link copied to clipboard.')
      window.setTimeout(() => setShareNote(''), 2500)
    } catch {
      setShareNote(url)
    }
  }

  return (
    <div className="loc-page">
      <section className="br-hero surface-paper" aria-labelledby="branch-title">
        <div className="wrap">
          <nav className="br-crumbs t-caption" aria-label="Breadcrumb">
            <Link to={routes.outlets}>Find a Café</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{outlet.city}</span>
          </nav>

          <span className="t-label loc-eyebrow">Sukoon The Cafe &middot; {outlet.state}</span>
          <h1 id="branch-title" className="br-hero__title">{outlet.city}</h1>
          <p className="br-hero__coords t-caption">{formatCoords(outlet.lat, outlet.lng)} &middot; Timezone: Asia/Kolkata</p>

          {openStatus && (
            <p className="br-hero__status sk-badge sk-badge--olive">{openStatus.label}</p>
          )}

          <div className="br-hero__actions">
            <ExternalButtonLink href={outlet.directionsUrl} variant="primary">
              Get Directions
            </ExternalButtonLink>
            <ExternalButtonLink href={outlet.placeUrl} variant="outline" showArrow={false}>
              View on Google Maps
            </ExternalButtonLink>
            <ButtonLink to={routes.menu} variant="outline">
              Explore Menu
            </ButtonLink>
            {outlet.phone && (
              <a href={`tel:${outlet.phone}`} className="sk-btn sk-btn--secondary">
                Call {outlet.city}
              </a>
            )}
            <button type="button" className="sk-btn sk-btn--ghost" onClick={handleShare}>
              Share Outlet
            </button>
          </div>
          {shareNote && <p className="t-caption br-share-note" role="status">{shareNote}</p>}
        </div>
      </section>

      <section className="br-body surface-warm">
        <div className="wrap br-grid">
          <div className="br-details">
            <h2 className="br-section-title">Branch Details</h2>
            <dl className="br-ledger">
              <div>
                <dt className="t-label">City &amp; State</dt>
                <dd>{outlet.city}, {outlet.state}, India</dd>
              </div>
              <div>
                <dt className="t-label">Street Address</dt>
                <dd>{outlet.address ?? 'Pending owner confirmation — use the verified Google Maps pin for navigation.'}</dd>
              </div>
              <div>
                <dt className="t-label">Opening Hours</dt>
                <dd>{outlet.hoursText ?? 'Pending owner confirmation — check Google Maps or confirm directly with the café.'}</dd>
              </div>
              <div>
                <dt className="t-label">Contact Phone</dt>
                <dd>
                  {outlet.phone ? (
                    <a href={`tel:${outlet.phone}`}>{outlet.phone}</a>
                  ) : (
                    'Pending owner confirmation.'
                  )}
                </dd>
              </div>
              <div>
                <dt className="t-label">Coordinates</dt>
                <dd>{formatCoords(outlet.lat, outlet.lng)}</dd>
              </div>
              <div>
                <dt className="t-label">Menu</dt>
                <dd>
                  Shared Sukoon digital menu — <Link to={routes.menu}>browse 131 verified items</Link>.
                </dd>
              </div>
            </dl>

            <div className="br-note">
              <p className="t-caption">
                Branch-specific photographs and amenities will be added here once verified by Sukoon ownership. We never publish unconfirmed outlet details.
              </p>
              <p className="t-caption" style={{ marginTop: '0.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.25rem', alignItems: 'center' }}>
                <ExternalLink href={outlet.placeUrl}>
                  Read reviews on Google Maps
                </ExternalLink>
                <a
                  href={instagram || BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  <InstagramIcon size={15} />
                  <span>{BRAND.instagramHandle}</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>

          <div className="br-map-wrap">
            <div className="loc-map-frame">
              {!mapLoaded && (
                <div className="loc-map-loading t-caption" aria-hidden="true">
                  Loading Google Maps pin for {outlet.city}…
                </div>
              )}
              <iframe
                title={`Google Map for ${outlet.name}`}
                src={outlet.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
              />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection outletSlug={outlet.slug} heading={`Guest notes · ${outlet.city}`} />

      <section className="br-related surface-espresso" aria-labelledby="related-outlets-title">
        <div className="wrap">
          <h2 id="related-outlets-title" className="br-related__title">Other Sukoon Cafés</h2>
          <div className="br-related__grid">
            {others.map(other => (
              <article key={other.id} className="br-related__card">
                <span className="t-label br-related__state">{other.state}</span>
                <h3>
                  <Link to={`/locate-us/${other.slug}/`}>{other.city}</Link>
                </h3>
                <p className="t-caption br-related__coords">{formatCoords(other.lat, other.lng)}</p>
                <div className="br-related__actions">
                  <Link to={`/locate-us/${other.slug}/`} className="text-link home-link--inverse">
                    <span>View Outlet</span>
                    <span className="link-arrow" aria-hidden="true">↗</span>
                  </Link>
                  <ExternalLink href={other.directionsUrl} className="home-link--inverse">
                    Directions
                  </ExternalLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

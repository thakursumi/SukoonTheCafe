import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Outlet } from '../../../shared/types'
import { ExternalLink } from '../ui/TextLink'

export function CityPicker({ outlets, detail = false }: { outlets: Outlet[]; detail?: boolean }) {
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState('')
  const key = detail ? params.get('city') : open
  const CityHeading = detail ? 'h2' : 'h3'

  if (!outlets.length) return <p>Outlet information will be available here.</p>

  return (
    <div className="cities">
      {outlets.map(outlet => {
        const active = outlet.key === key
        return (
          <article key={outlet.key}>
            <CityHeading className="city-heading">
              <button
                type="button"
                aria-expanded={active}
                aria-controls={'city-' + outlet.key}
                onClick={() => {
                  const next = active ? '' : outlet.key
                  if (detail) {
                    setParams(next ? { city: next } : {}, { replace: true, preventScrollReset: true })
                  } else {
                    setOpen(next)
                  }
                }}
              >
                {outlet.city}
                <span aria-hidden="true">{active ? '−' : '+'}</span>
              </button>
            </CityHeading>
            <div id={'city-' + outlet.key} className="city-detail" hidden={!active}>
              {active && outlet.mapEmbed && (
                <iframe
                  className="map-preview"
                  title={outlet.city + ' café map'}
                  loading="lazy"
                  src={outlet.mapEmbed}
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
              {outlet.image && active && (
                <div className="city-photo">
                  <img
                    src={outlet.image}
                    alt={'Sukoon in ' + outlet.city}
                    width="420"
                    height="315"
                    loading="lazy"
                  />
                </div>
              )}
              <div>
                <p>{outlet.address || 'Chhattisgarh'}</p>
                {outlet.hours && <p>{outlet.hours}</p>}
                {!outlet.address && !outlet.hours && !outlet.phone && !outlet.directions && (
                  <p>Outlet details will be added once confirmed.</p>
                )}
                <div className="actions">
                  {outlet.placeUrl && (
                    <ExternalLink href={outlet.placeUrl} showArrow={false}>
                      View on Google Maps
                    </ExternalLink>
                  )}
                  {outlet.directions && <ExternalLink href={outlet.directions}>Directions</ExternalLink>}
                  {outlet.phone && (
                    <a className="text-link" href={'tel:' + outlet.phone}>
                      Call {outlet.city}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

import type { CSSProperties } from 'react'
import { routes } from '../../data/routes'
import { useReveal } from '../../lib/useReveal'
import { BotanicalSprig, SteamWisp } from '../ui/BrandGraphics'
import { ButtonLink } from '../ui/Button'
import { Cup } from '../ui/Cup'

export function ClosingCta() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.16 })

  return (
    <section
      ref={ref}
      className="home-band home-closing surface-warm"
      aria-labelledby="closing-cta-title"
    >
      <div className="wrap home-closing__inner">
        <div
          className={`home-closing__visual motion-fade${visible ? ' is-visible' : ''}`}
          aria-hidden="true"
        >
          <SteamWisp size={36} className="home-closing__steam" />
          <Cup className="home-closing__cup" />
        </div>

        <div
          className={`home-closing__copy motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 1 } as CSSProperties}
        >
          <span className="t-label home-eyebrow">Slow living &middot; Chhattisgarh</span>
          <h2 id="closing-cta-title" className="home-closing__title">
            Your next little moment of <em>Sukoon</em> awaits.
          </h2>
          <p className="home-closing__lead">
            Take a look through our menu or drop by the café closest to you. A warm cup is always waiting.
          </p>
          <div className="home-closing__actions">
            <ButtonLink to={routes.menu} variant="primary">
              <span>Explore Menu</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </ButtonLink>
            <ButtonLink to={routes.outlets} variant="outline">
              <span>Find a Café</span>
            </ButtonLink>
          </div>
          <div className="home-closing__sprig" aria-hidden="true">
            <BotanicalSprig size={34} />
          </div>
        </div>
      </div>
    </section>
  )
}

import { routes } from '../data/routes'
import { ButtonLink } from '../components/ui/Button'
import { Cup } from '../components/ui/Cup'

export default function NotFoundPage() {
  return (
    <section className="paper inner-page" aria-labelledby="not-found-title">
      <div
        className="wrap"
        style={{
          display: 'grid',
          justifyItems: 'center',
          textAlign: 'center',
          gap: '1.15rem',
          paddingBlock: 'clamp(2rem, 6vw, 4.5rem)',
        }}
      >
        <div style={{ width: 'clamp(5.5rem, 12vw, 8rem)' }} aria-hidden="true">
          <Cup />
        </div>
        <span className="t-label" style={{ color: 'var(--palette-latte-text)' }}>
          404 &middot; Page Unavailable
        </span>
        <h1 id="not-found-title" style={{ marginBottom: 0 }}>
          A quiet wrong turn.
        </h1>
        <p className="reading" style={{ marginBottom: 0 }}>
          The page you requested could not be found. Return to the main café menu, find a branch across Chhattisgarh, or head back home.
        </p>
        <div className="actions" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
          <ButtonLink to={routes.home} variant="primary">
            Back to Sukoon
          </ButtonLink>
          <ButtonLink to={routes.menu} variant="outline">
            Explore Menu
          </ButtonLink>
          <ButtonLink to={routes.outlets} variant="outline">
            Find a Café
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

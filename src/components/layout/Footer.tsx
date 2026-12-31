import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { BRAND, FOOTER_EXPLORE_LINKS, POLICY_DISCLOSURE } from '../../data/brand'
import { getScrollBehavior } from '../../lib/motion'
import { OUTLETS } from '../../data/outlets'
import { routes } from '../../data/routes'
import { useAmbientPause } from '../motion/MotionPrimitives'
import { CoffeeRingMark, SteamWisp } from '../ui/BrandGraphics'
import { ButtonLink } from '../ui/Button'
import { Emblem } from '../ui/Emblem'
import { ArrowUpIcon, InstagramIcon, MapPinIcon } from '../ui/SocialIcons'

export function Footer({ instagram }: { instagram?: string }) {
  const footerRef = useRef<HTMLElement>(null)
  const ambientActive = useAmbientPause(footerRef)
  const igUrl = instagram || BRAND.instagramUrl
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() })
  }

  return (
    <footer
      ref={footerRef}
      className={`sk-footer surface-espresso${ambientActive ? '' : ' is-paused'}`}
      data-ambient={ambientActive ? 'active' : 'paused'}
    >
      <CoffeeRingMark size={260} className="sk-footer__ring" />

      <div className="wrap sk-footer__inner">
        <div className="sk-footer__top">
          <div className="sk-footer__brand-col">
            <Link className="brand" to={routes.home} aria-label={`${BRAND.name} home`}>
              <Emblem />
              <span>
                {BRAND.wordmark}
                <span className="brand-sub"> {BRAND.sublabel}</span>
              </span>
            </Link>
            <p className="sk-footer__statement">{BRAND.statement}</p>
            <div className="sk-footer__ctas">
              <ButtonLink to={routes.menu} variant="primary" size="sm">
                <span>Explore Menu</span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </ButtonLink>
              <ButtonLink to={routes.outlets} variant="outline" size="sm">
                <span>Find a Café</span>
              </ButtonLink>
            </div>
          </div>

          <div className="sk-footer__groups">
            <nav className="sk-footer__group" aria-label="Explore">
              <h2 className="sk-footer__heading">Explore</h2>
              <ul className="sk-footer__list">
                {FOOTER_EXPLORE_LINKS.map(link => (
                  <li key={link.id}>
                    <Link className="sk-footer__link" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="sk-footer__group" aria-label="Our Cafés">
              <h2 className="sk-footer__heading">Our Cafés</h2>
              <ul className="sk-footer__list">
                {OUTLETS.map(outlet => (
                  <li key={outlet.slug}>
                    <Link className="sk-footer__link" to={`/locate-us/${outlet.slug}/`}>
                      <MapPinIcon size={14} />
                      <span>{outlet.city}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="sk-footer__group" aria-label="Connect and Information">
              <h2 className="sk-footer__heading">Connect</h2>
              <ul className="sk-footer__list">
                <li>
                  <a
                    className="sk-footer__link"
                    href={igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow ${BRAND.name} on Instagram ${BRAND.instagramHandle} (opens in a new tab)`}
                  >
                    <InstagramIcon size={15} />
                    <span>Instagram</span>
                    <span className="link-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <Link className="sk-footer__link" to={`${routes.contact}#enquiry-form`}>
                    Send an Enquiry
                  </Link>
                </li>
                <li>
                  <Link className="sk-footer__link" to={`${routes.contact}?mode=feedback`}>
                    Share Feedback
                  </Link>
                </li>
                {BRAND.verifiedEmail && (
                  <li>
                    <a className="sk-footer__link" href={`mailto:${BRAND.verifiedEmail}`}>
                      {BRAND.verifiedEmail}
                    </a>
                  </li>
                )}
                {BRAND.verifiedPhone && (
                  <li>
                    <a className="sk-footer__link" href={`tel:${BRAND.verifiedPhone}`}>
                      {BRAND.verifiedPhone}
                    </a>
                  </li>
                )}
                {BRAND.verifiedWhatsApp && (
                  <li>
                    <a
                      className="sk-footer__link"
                      href={`https://wa.me/${BRAND.verifiedWhatsApp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>WhatsApp</span>
                      <span className="link-arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                )}
                {BRAND.privacyPolicyUrl && (
                  <li>
                    <Link className="sk-footer__link" to={BRAND.privacyPolicyUrl}>
                      Privacy Policy
                    </Link>
                  </li>
                )}
                {BRAND.termsUrl && (
                  <li>
                    <Link className="sk-footer__link" to={BRAND.termsUrl}>
                      Terms
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>

        <div className="sk-footer__wordmark-band" aria-hidden="true">
          <div className="sk-footer__wordmark-wrap">
            <span className="sk-footer__wordmark">{BRAND.wordmark}</span>
            <span className="sk-footer__wordmark-dev" lang="hi">सुकून</span>
          </div>
          <div className="sk-footer__steam-badge">
            <SteamWisp size={34} className="sk-footer__steam" />
            <p className="sk-footer__tagline">{BRAND.region}</p>
          </div>
        </div>

        <div className="sk-footer__bottom">
          <div className="sk-footer__legal">
            <p className="sk-footer__copy">
              &copy; {currentYear} {BRAND.name} &middot; {BRAND.region}
            </p>
            <p className="sk-footer__policy-note">{POLICY_DISCLOSURE}</p>
          </div>

          <button type="button" className="sk-footer__top-btn" onClick={scrollToTop}>
            <ArrowUpIcon size={14} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}

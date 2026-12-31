import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { primaryCta, primaryNavItems, routes } from '../../data/routes'
import { scheduleRaf } from '../../lib/motion'
import { Emblem } from '../ui/Emblem'
import { MobileNavDrawer } from './MobileNavDrawer'

export function Header({ instagram }: { instagram?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    const scheduled = scheduleRaf(updateScroll)
    updateScroll()
    window.addEventListener('scroll', scheduled.run, { passive: true })
    window.addEventListener('resize', scheduled.run, { passive: true })
    return () => {
      window.removeEventListener('scroll', scheduled.run)
      window.removeEventListener('resize', scheduled.run)
      scheduled.cancel()
    }
  }, [pathname])

  const headerClasses = [
    'masthead',
    isHome ? 'masthead--home' : 'masthead--inner',
    scrolled ? 'is-scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={headerClasses}>
        <div className="masthead-inner">
          <div className="masthead-brand">
            <Link className="brand" to={routes.home} aria-label="Sukoon The Cafe home">
              <Emblem />
              <span>
                Sukoon<span className="brand-sub"> THE CAFE</span>
              </span>
            </Link>
          </div>

          <nav className="desktop-nav" aria-label="Main navigation">
            {primaryNavItems.map(item => (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="masthead-actions">
            <NavLink
              to={primaryCta.to}
              className={({ isActive }) => (isActive ? 'nav-cta is-active' : 'nav-cta')}
            >
              <span>{primaryCta.label}</span>
              <span className="link-arrow nav-cta__arrow" aria-hidden="true">↗</span>
            </NavLink>

            <button
              ref={triggerRef}
              type="button"
              className={menuOpen ? 'nav-hamburger is-open' : 'nav-hamburger'}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-haspopup="dialog"
              onClick={() => setMenuOpen(prev => !prev)}
            >
              <span className="nav-hamburger__bars" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        open={menuOpen}
        onClose={closeMenu}
        returnFocusTo={triggerRef}
        instagram={instagram}
      />
    </>
  )
}

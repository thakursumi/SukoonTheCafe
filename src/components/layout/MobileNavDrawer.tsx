import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BRAND } from '../../data/brand'
import { primaryNavItems, routes } from '../../data/routes'
import { BotanicalSprig, CoffeeRingMark } from '../ui/BrandGraphics'
import { ButtonLink } from '../ui/Button'
import { Divider } from '../ui/Divider'
import { Emblem } from '../ui/Emblem'
import { InstagramIcon } from '../ui/SocialIcons'

export function MobileNavDrawer({
  open,
  onClose,
  returnFocusTo,
  instagram,
}: {
  open: boolean
  onClose: () => void
  returnFocusTo: { current: HTMLButtonElement | null }
  instagram?: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)
  const { key: locationKey } = useLocation()

  // Close drawer cleanly on any history navigation (including browser Back/Forward).
  const initialKeyRef = useRef(locationKey)
  useEffect(() => {
    if (locationKey !== initialKeyRef.current) {
      initialKeyRef.current = locationKey
      if (open) onClose()
    }
  }, [locationKey, open, onClose])

  // Manage native modal dialog lifecycle, body scroll lock, focus return, and desktop resize cleanup.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      wasOpenRef.current = true
      const prevOverflow = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      if (!dialog.open) dialog.showModal()
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus({ preventScroll: true })
      })

      const desktopQuery = window.matchMedia('(min-width: 960px)')
      const onMediaChange = (event: MediaQueryListEvent) => {
        if (event.matches) onClose()
      }
      desktopQuery.addEventListener('change', onMediaChange)

      return () => {
        desktopQuery.removeEventListener('change', onMediaChange)
        document.documentElement.style.overflow = prevOverflow
      }
    }

    if (dialog.open) dialog.close()
    if (wasOpenRef.current) {
      wasOpenRef.current = false
      window.requestAnimationFrame(() => {
        if (returnFocusTo.current && returnFocusTo.current.offsetParent !== null) {
          returnFocusTo.current.focus({ preventScroll: true })
        }
      })
    }
  }, [open, onClose, returnFocusTo])

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation-drawer"
      className="sk-drawer surface-paper"
      aria-label="Site navigation"
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
    >
      <CoffeeRingMark size={260} className="sk-drawer__watermark" />

      <div className="sk-drawer__inner">
        <div className="sk-drawer__header">
          <Link className="brand" to={routes.home} onClick={onClose} aria-label="Sukoon The Cafe home">
            <Emblem />
            <span>
              Sukoon<span className="brand-sub"> THE CAFE</span>
            </span>
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className="sk-drawer__close"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="sk-drawer__nav" aria-label="Mobile navigation">
          <ul>
            {primaryNavItems.map((item, index) => (
              <li key={item.id} style={{ '--stagger-index': index } as React.CSSProperties}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => (isActive ? 'sk-drawer__link is-active' : 'sk-drawer__link')}
                  onClick={onClose}
                >
                  <span className="sk-drawer__index t-label" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="sk-drawer__label">{item.label}</span>
                  <span className="sk-drawer__arrow" aria-hidden="true">↗</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sk-drawer__footer">
          <Divider variant="bean" className="sk-drawer__divider" />
          <div className="sk-drawer__ctas">
            <ButtonLink to={routes.outlets} variant="primary" size="mobile" onClick={onClose}>
              <span>Find a Café</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </ButtonLink>
            <ButtonLink to={routes.menu} variant="outline" size="mobile" onClick={onClose}>
              <span>Explore Menu</span>
            </ButtonLink>
          </div>
          <div className="sk-drawer__meta">
            <span className="sk-drawer__location">
              <BotanicalSprig size={22} />
              <span>Chhattisgarh, India</span>
            </span>
            {(instagram || BRAND.instagramUrl) && (
              <a
                href={instagram || BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-external"
                aria-label={`Follow ${BRAND.name} on Instagram ${BRAND.instagramHandle} (opens in a new tab)`}
              >
                <InstagramIcon size={16} />
                <span>Instagram</span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

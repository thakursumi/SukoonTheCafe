import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

export function SiteLayout({
  instagram,
  children,
}: {
  instagram?: string
  children: ReactNode
}) {
  const previousPath = useRef('')
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (previousPath.current && previousPath.current !== location.pathname) {
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
    if (location.hash) {
      const targetId = location.hash.slice(1)
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView()
      })
    }
    previousPath.current = location.pathname
  }, [location.pathname, location.hash])

  return (
    <div className="site-shell">
      <a className="skip-main" href="#main">Skip to content</a>
      <Header instagram={instagram} />
      <main id="main" ref={mainRef} tabIndex={-1} className="site-main">
        <div key={location.pathname} className="motion-page">
          {children}
        </div>
      </main>
      <Footer instagram={instagram} />
    </div>
  )
}

import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { routes } from './data/routes'
import { useSiteContent } from './data/useSiteContent'
import { SeoHead } from './seo/SeoHead'
import { SiteLayout } from './components/layout/SiteLayout'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { LoadingState } from './components/ui/LoadingState'
import { HomePage } from './pages/HomePage'

const MenuPage = lazy(() => import('./pages/MenuPage'))
const LocateUsPage = lazy(() => import('./pages/LocateUsPage'))
const OutletDetailPage = lazy(() => import('./pages/OutletDetailPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export function App() {
  const content = useSiteContent()

  return (
    <>
      <SeoHead />
      <SiteLayout instagram={content.settings?.instagram}>
        <ErrorBoundary>
          <Suspense fallback={<LoadingState />}>
            <Routes>
              <Route path="/" element={<HomePage content={content} />} />
              <Route path="/menu" element={<MenuPage items={content.menu} />} />
              <Route path="/locate-us" element={<LocateUsPage outlets={content.outlets} />} />
              <Route
                path="/locate-us/:slug"
                element={<OutletDetailPage outlets={content.outlets} instagram={content.settings?.instagram} />}
              />
              <Route
                path="/gallery"
                element={<GalleryPage photos={content.gallery} instagram={content.settings?.instagram} />}
              />
              <Route path="/about" element={<AboutPage outlets={content.outlets} />} />
              <Route path="/services" element={<Navigate replace to={routes.story} />} />
              <Route
                path="/contact"
                element={<ContactPage outlets={content.outlets} instagram={content.settings?.instagram} />}
              />
              <Route path="/track-order" element={<TrackOrderPage url={content.settings?.trackingUrl} />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </SiteLayout>
    </>
  )
}

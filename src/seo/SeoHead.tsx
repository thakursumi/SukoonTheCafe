import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildOutletJsonLd, getOutletBySlug } from '../data/outlets'
import { SITE_ORIGIN, resolveRouteMeta } from './routeMeta'

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    for (const [key, value] of Object.entries(attrs)) {
      element.setAttribute(key, value)
    }
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', rel)
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = resolveRouteMeta(pathname)
    const canonicalUrl = SITE_ORIGIN + (meta.path === '/404' ? pathname : meta.path)
    const ogImageUrl = SITE_ORIGIN + (meta.ogImage ?? '/media/og-sukoon.jpg')

    document.title = meta.title
    upsertMeta('meta[name="description"]', { name: 'description' }, meta.description)
    upsertMeta('meta[name="robots"]', { name: 'robots' }, meta.robots ?? 'index, follow')
    upsertLink('canonical', canonicalUrl)

    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title)
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description)
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl)
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImageUrl)

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title)
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description)
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImageUrl)

    // Inject per-outlet CafeOrCoffeeShop JSON-LD on /locate-us/:slug/
    const branchId = 'sukoon-outlet-jsonld'
    const existing = document.getElementById(branchId)
    const branchMatch = pathname.replace(/\/$/, '').match(/^\/locate-us\/([^/]+)$/)
    const outlet = branchMatch ? getOutletBySlug(branchMatch[1]) : undefined
    if (outlet) {
      const script = existing ?? document.createElement('script')
      script.id = branchId
      script.setAttribute('type', 'application/ld+json')
      script.textContent = JSON.stringify(buildOutletJsonLd(outlet, SITE_ORIGIN))
      if (!existing) document.head.appendChild(script)
    } else if (existing) {
      existing.remove()
    }

    // Inject dynamic BreadcrumbList JSON-LD on indexable inner routes
    const crumbId = 'sukoon-breadcrumb-jsonld'
    const existingCrumb = document.getElementById(crumbId)
    const norm = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
    const labelMap: Record<string, string> = {
      '/about': 'Our Story',
      '/menu': 'Menu',
      '/gallery': 'Gallery',
      '/locate-us': 'Find a Café',
      '/contact': 'Contact',
    }
    let crumbs: Array<{ name: string; item: string }> | null = null
    if (outlet) {
      crumbs = [
        { name: 'Home', item: `${SITE_ORIGIN}/` },
        { name: 'Find a Café', item: `${SITE_ORIGIN}/locate-us/` },
        { name: outlet.city, item: `${SITE_ORIGIN}/locate-us/${outlet.slug}/` },
      ]
    } else if (labelMap[norm]) {
      crumbs = [
        { name: 'Home', item: `${SITE_ORIGIN}/` },
        { name: labelMap[norm], item: `${SITE_ORIGIN}${norm}/` },
      ]
    }
    if (crumbs) {
      const script = existingCrumb ?? document.createElement('script')
      script.id = crumbId
      script.setAttribute('type', 'application/ld+json')
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: c.name,
          item: c.item,
        })),
      })
      if (!existingCrumb) document.head.appendChild(script)
    } else if (existingCrumb) {
      existingCrumb.remove()
    }
  }, [pathname])

  return null
}

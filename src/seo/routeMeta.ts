export const SITE_ORIGIN = (import.meta.env.VITE_SITE_URL || 'https://sukoon-the-cafe-seven.vercel.app').replace(/\/$/, '')

export interface RouteMeta {
  title: string
  description: string
  path: string
  robots?: string
  ogImage?: string
}

const DEFAULT_OG_IMAGE = '/media/og-sukoon.jpg'

export const routeMetaMap: Record<string, RouteMeta> = {
  '/': {
    title: 'Sukoon The Cafe | Chhattisgarh',
    description: 'Explore the menu, view photos, and find Sukoon The Cafe across Kanker, Raipur, Bhilai, and Jagdalpur in Chhattisgarh.',
    path: '/',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/about': {
    title: 'Our Story | Sukoon The Cafe',
    description: 'Learn the story behind Sukoon The Cafe — crafted coffee, comforting food, and warm spaces designed for slowing down across Chhattisgarh.',
    path: '/about/',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/menu': {
    title: 'Menu | Sukoon The Cafe',
    description: 'Browse Sukoon The Cafe menu highlights and view the full café menu with prices, featuring coffee, pizza, pasta, waffles, and more.',
    path: '/menu/',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/gallery': {
    title: 'Inside Sukoon | Sukoon The Cafe',
    description: 'Step inside Sukoon The Cafe through authentic photographs of our coffee counter, arched seating, wall art, and evening storefront, plus representative coffee, food, and dessert visuals.',
    path: '/gallery/',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/locate-us': {
    title: 'Find a Café | Sukoon The Cafe',
    description: 'Locate Sukoon The Cafe in Kanker, Raipur, Bhilai, and Jagdalpur with Google Maps pins and directions.',
    path: '/locate-us/',
    ogImage: '/media/storefront.webp',
  },
  '/contact': {
    title: 'Contact | Sukoon The Cafe',
    description: 'Send an enquiry or private feedback, browse frequently asked questions, find Sukoon The Cafe outlets across Chhattisgarh, or connect on Instagram.',
    path: '/contact/',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/track-order': {
    title: 'Order tracking | Sukoon The Cafe',
    description: 'Look up an existing Sukoon The Cafe order using your order ID and billing email.',
    path: '/track-order/',
    robots: 'noindex, follow',
    ogImage: DEFAULT_OG_IMAGE,
  },
}

export const notFoundMeta: RouteMeta = {
  title: 'Page unavailable | Sukoon The Cafe',
  description: 'The requested page could not be found on Sukoon The Cafe.',
  path: '/404',
  robots: 'noindex, follow',
  ogImage: DEFAULT_OG_IMAGE,
}

export function resolveRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  if (routeMetaMap[normalized]) return routeMetaMap[normalized]

  const branchMatch = normalized.match(/^\/locate-us\/(kanker|raipur|bhilai|jagdalpur)$/)
  if (branchMatch) {
    const slug = branchMatch[1]
    const city = slug[0].toUpperCase() + slug.slice(1)
    return {
      title: `Sukoon The Cafe ${city} | Chhattisgarh`,
      description: `Find Sukoon The Cafe in ${city}, Chhattisgarh with verified Google Maps pin, directions, and digital menu access.`,
      path: `/locate-us/${slug}/`,
      ogImage: DEFAULT_OG_IMAGE,
    }
  }

  return notFoundMeta
}

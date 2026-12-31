export interface EntryMeta {
  key: string
  published: boolean
  rank: number
}

export interface GalleryImage extends EntryMeta {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface MenuItem extends EntryMeta {
  category: string
  name: string
  description: string
  priceInPaise?: number
  priceVerified?: boolean
}

export interface Outlet extends EntryMeta {
  city: string
  address?: string
  hours?: string
  phone?: string
  placeUrl?: string
  mapEmbed?: string
  directions?: string
  image?: string
}

export interface Settings extends EntryMeta {
  instagram: string
  story: string
  storyImage?: GalleryImage
  trackingUrl?: string
}

export interface Content {
  menu: MenuItem[]
  outlets: Outlet[]
  gallery: GalleryImage[]
  settings: Settings
}

export type PageContent = Omit<Content, 'settings'> & { settings: Settings | null }

export const menuHighlights = ['specialty-coffee', 'pizza', 'pesto-pasta', 'hot-chocolate', 'soups'] as const

export function publicMenu(item: MenuItem): MenuItem {
  if (item.priceVerified) return item
  const { priceInPaise: _price, priceVerified: _verified, ...publicItem } = item
  return publicItem
}

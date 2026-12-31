export const routes = {
  home: '/',
  story: '/about/',
  gallery: '/gallery/',
  menu: '/menu/',
  outlets: '/locate-us/',
  contact: '/contact/',
  trackOrder: '/track-order/',
} as const

export interface NavItem {
  id: string
  label: string
  to: string
  end?: boolean
}

export const primaryNavItems: readonly NavItem[] = [
  { id: 'home', label: 'Home', to: routes.home, end: true },
  { id: 'story', label: 'Our Story', to: routes.story },
  { id: 'menu', label: 'Menu', to: routes.menu },
  { id: 'gallery', label: 'Gallery', to: routes.gallery },
  { id: 'contact', label: 'Contact', to: routes.contact },
] as const

export const primaryCta: NavItem = {
  id: 'outlets',
  label: 'Find a Café',
  to: routes.outlets,
}

export const MENU_PDF_URL = '/media/full-menu.pdf'

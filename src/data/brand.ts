import { routes } from './routes'

/**
 * Centralized brand identity, verified communication channels, and policy disclosures.
 * Optional contact and policy fields stay `undefined` until verified & approved by ownership.
 */
export interface BrandConfig {
  name: string
  wordmark: string
  sublabel: string
  tagline: string
  statement: string
  region: string
  instagramHandle: string
  instagramUrl: string
  verifiedEmail?: string
  verifiedPhone?: string
  verifiedWhatsApp?: string
  privacyPolicyUrl?: string
  termsUrl?: string
}

export const BRAND: BrandConfig = {
  name: 'Sukoon The Cafe',
  wordmark: 'Sukoon',
  sublabel: 'THE CAFE',
  tagline: 'A little pause. A lot of Sukoon.',
  statement:
    'Handcrafted coffee, comforting food, and calm corners across Chhattisgarh — made for slow mornings and unhurried conversations.',
  region: 'Chhattisgarh, India',
  instagramHandle: '@sukoonthecafeindia',
  instagramUrl: 'https://www.instagram.com/sukoonthecafeindia/',
}

export interface FooterNavLink {
  id: string
  label: string
  to: string
}

export const FOOTER_EXPLORE_LINKS: readonly FooterNavLink[] = [
  { id: 'home', label: 'Home', to: routes.home },
  { id: 'story', label: 'Our Story', to: routes.story },
  { id: 'menu', label: 'Menu', to: routes.menu },
  { id: 'gallery', label: 'Gallery', to: routes.gallery },
  { id: 'outlets', label: 'Find a Café', to: routes.outlets },
  { id: 'contact', label: 'Contact', to: routes.contact },
]

export const POLICY_DISCLOSURE =
  'Enquiries and private feedback are used solely to review and respond to your message. No advertising cookies or third-party trackers are loaded. Formal Privacy Policy and Terms are pending owner approval.'

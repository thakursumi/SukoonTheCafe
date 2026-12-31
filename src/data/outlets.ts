import type { Outlet } from '../../shared/types'

export type OutletSlug = 'kanker' | 'raipur' | 'bhilai' | 'jagdalpur'

export interface DailySchedule {
  /** 0 = Sunday ... 6 = Saturday */
  day: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** 24h "HH:MM" in Asia/Kolkata */
  open: string
  /** 24h "HH:MM" in Asia/Kolkata; if <= open, interpreted as closing after midnight */
  close: string
  closed?: boolean
}

export interface OutletPhoto {
  src: string
  avifSrc?: string
  alt: string
  caption: string
  width: number
  height: number
}

export type OutletAmenityKey =
  | 'dine-in'
  | 'takeaway'
  | 'delivery'
  | 'wifi'
  | 'parking'
  | 'wheelchair'
  | 'indoor-seating'
  | 'outdoor-seating'

export interface EnrichedOutlet {
  id: string
  slug: OutletSlug
  name: string
  city: string
  state: string
  country: 'IN'
  timezone: 'Asia/Kolkata'
  lat: number
  lng: number
  cid: string
  placeUrl: string
  mapEmbed: string
  directionsUrl: string
  active: boolean
  verificationStatus: 'pin-verified-nap-pending' | 'verified'
  /** Optional fields populated only once owner-verified */
  address?: string
  hoursText?: string
  schedule?: readonly DailySchedule[]
  phone?: string
  whatsapp?: string
  amenities?: readonly OutletAmenityKey[]
  photos?: readonly OutletPhoto[]
  menuPdfUrl?: string
}

const RAW_OUTLETS: readonly {
  slug: OutletSlug
  city: string
  lat: number
  lng: number
  feature: string
}[] = [
  { slug: 'kanker', city: 'Kanker', lat: 20.263561, lng: 81.5017065, feature: '0x3a2efdf5dedc5ebf:0x9383b1f40a9bcfe1' },
  { slug: 'raipur', city: 'Raipur', lat: 21.2345127, lng: 81.6513642, feature: '0x3a28ddd85232a4c5:0x291c19aa2664e58a' },
  { slug: 'bhilai', city: 'Bhilai', lat: 21.2191091, lng: 81.3230708, feature: '0x3a293d439967e93b:0x45a9d33db2abc43e' },
  { slug: 'jagdalpur', city: 'Jagdalpur', lat: 19.0902751, lng: 82.0260876, feature: '0x3a301300614aeccb:0x250e6a58c9b63e4' },
]

export const OUTLETS: readonly EnrichedOutlet[] = RAW_OUTLETS.map(row => {
  const cid = BigInt(row.feature.split(':')[1]).toString()
  const pin = `${row.lat},${row.lng}`
  return {
    id: `sukoon-${row.slug}`,
    slug: row.slug,
    name: `Sukoon The Cafe — ${row.city}`,
    city: row.city,
    state: 'Chhattisgarh',
    country: 'IN',
    timezone: 'Asia/Kolkata',
    lat: row.lat,
    lng: row.lng,
    cid,
    placeUrl: `https://www.google.com/maps?cid=${cid}`,
    mapEmbed: `https://www.google.com/maps?q=${pin}&z=17&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pin}`,
    active: true,
    verificationStatus: 'pin-verified-nap-pending',
  }
})

export function getOutletBySlug(slug?: string): EnrichedOutlet | undefined {
  if (!slug) return undefined
  const key = slug.toLowerCase()
  return OUTLETS.find(o => o.slug === key && o.active)
}

export function mergeCmsOutlet(base: EnrichedOutlet, cms?: Outlet): EnrichedOutlet {
  if (!cms) return base
  return {
    ...base,
    address: cms.address ?? base.address,
    hoursText: cms.hours ?? base.hoursText,
    phone: cms.phone ?? base.phone,
    placeUrl: cms.placeUrl ?? base.placeUrl,
    mapEmbed: cms.mapEmbed ?? base.mapEmbed,
    directionsUrl: cms.directions ?? base.directionsUrl,
  }
}

export function formatCoords(lat: number, lng: number): string {
  return `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)))
}

export function formatDistanceKm(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m away`
  return `${km.toFixed(km < 10 ? 1 : 0)} km away`
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

export interface OpenStatus {
  isOpen: boolean
  label: string
}

/**
 * Timezone-safe Asia/Kolkata open/closed check handling overnight ranges across midnight.
 * Returns null whenever schedule data is missing/unverified so we never fabricate "Open now".
 */
export function getOutletOpenStatus(
  schedule?: readonly DailySchedule[],
  now: Date = new Date(),
): OpenStatus | null {
  if (!schedule || schedule.length === 0) return null

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now)

  const weekdayMap: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6> = {
    Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
  }
  const dayStr = parts.find(p => p.type === 'weekday')?.value ?? 'Sun'
  const hour = Number(parts.find(p => p.type === 'hour')?.value ?? '0') % 24
  const minute = Number(parts.find(p => p.type === 'minute')?.value ?? '0')
  const today = weekdayMap[dayStr] ?? 0
  const prevDay = ((today + 6) % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6
  const currentMins = hour * 60 + minute

  const todayEntry = schedule.find(s => s.day === today)
  if (todayEntry && !todayEntry.closed) {
    const start = parseMinutes(todayEntry.open)
    const end = parseMinutes(todayEntry.close)
    if (end > start) {
      if (currentMins >= start && currentMins < end) {
        return { isOpen: true, label: `Open now · until ${todayEntry.close} IST` }
      }
    } else if (currentMins >= start) {
      return { isOpen: true, label: `Open now · until ${todayEntry.close} IST` }
    }
  }

  const prevEntry = schedule.find(s => s.day === prevDay)
  if (prevEntry && !prevEntry.closed) {
    const start = parseMinutes(prevEntry.open)
    const end = parseMinutes(prevEntry.close)
    if (end <= start && currentMins < end) {
      return { isOpen: true, label: `Open now · until ${prevEntry.close} IST` }
    }
  }

  return { isOpen: false, label: 'Closed now' }
}

export function buildOutletJsonLd(outlet: EnrichedOutlet, siteOrigin: string) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: outlet.name,
    url: `${siteOrigin}/locate-us/${outlet.slug}/`,
    hasMenu: `${siteOrigin}/menu/`,
    hasMap: outlet.placeUrl,
    sameAs: ['https://www.instagram.com/sukoonthecafeindia/'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: outlet.city,
      addressRegion: outlet.state,
      addressCountry: outlet.country,
      ...(outlet.address ? { streetAddress: outlet.address } : {}),
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: outlet.lat,
      longitude: outlet.lng,
    },
  }
  if (outlet.phone) schema.telephone = outlet.phone
  if (outlet.hoursText) schema.openingHours = outlet.hoursText
  return schema
}

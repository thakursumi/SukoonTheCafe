import { z } from 'zod'
export { menuHighlights, publicMenu } from './types.ts'
export type { Content, EntryMeta, GalleryImage, MenuItem, Outlet, PageContent, Settings } from './types.ts'
export { seed } from './seed.ts'

const id = z.string().regex(/^[a-z0-9-]+$/)
const copy = z.string().trim().min(1).max(1500)
const https = z.url({ protocol: /^https$/ })
const asset = z.union([z.string().regex(/^\/media\/[a-z0-9/_-]+\.(avif|webp|png|jpe?g)$/i), https])
const entry = z.object({ key: id, published: z.boolean(), rank: z.number().int().nonnegative() })

export const gallerySchema = entry.extend({
  src: asset,
  alt: copy,
  caption: copy,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
})

export const menuSchema = entry
  .extend({
    category: copy,
    name: copy,
    description: copy,
    priceInPaise: z.number().int().positive().optional(),
    priceVerified: z.boolean().optional(),
  })
  .refine(item => item.priceVerified !== true || item.priceInPaise !== undefined, 'Verified price requires an amount')

export const outletSchema = entry.extend({
  city: copy,
  address: copy.optional(),
  hours: copy.optional(),
  phone: z.string().regex(/^\+[1-9]\d{7,14}$/).optional(),
  placeUrl: https.optional(),
  mapEmbed: z.string().regex(/^https:\/\/www\.google\.com\/maps(?:\/embed[/?]|\?q=)/).optional(),
  directions: https.optional(),
  image: asset.optional(),
})

export const settingsSchema = entry.extend({
  instagram: https,
  story: copy,
  storyImage: gallerySchema.optional(),
  trackingUrl: https.optional(),
})

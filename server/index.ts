import express from 'express'
import mongoose from 'mongoose'
import { resolve } from 'node:path'
import { existsSync, readFileSync } from 'node:fs'
import { z } from 'zod'
import { collections } from './collections.ts'
import { publicMenu, seed } from '../shared/content.ts'
import { ENQUIRY_LIMITS, type AcceptedEnquiryRecord } from '../shared/enquiry.ts'
import {
  getEnquiryStatusResponse,
  handleEnquirySubmission,
  loadEnquiryConfig,
  type EnquiryPersistenceAdapter,
} from './enquiryService.ts'

const config = z.object({
  HOST: z.string().default('127.0.0.1'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4173),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//).optional(),
  LEGACY_TRACKING_URL: z.url({ protocol: /^https$/ }).optional(),
  REQUIRE_DATABASE: z.enum(['true', 'false']).default('false'),
  ENABLE_MONGODB_ENQUIRIES: z.enum(['true', 'false']).default('false'),
}).parse({
  ...process.env,
  MONGODB_URI: process.env.MONGODB_URI || undefined,
  LEGACY_TRACKING_URL: process.env.LEGACY_TRACKING_URL || undefined,
})

if (config.REQUIRE_DATABASE === 'true' && !config.MONGODB_URI) throw new Error('Set MONGODB_URI')
const database = Boolean(config.MONGODB_URI)
if (config.MONGODB_URI) await mongoose.connect(config.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })

const enquiryConfig = loadEnquiryConfig()
const enquiryPersistence: EnquiryPersistenceAdapter | undefined =
  database && config.ENABLE_MONGODB_ENQUIRIES === 'true'
    ? (() => {
        const schema = new mongoose.Schema(
          {
            referenceId: { type: String, required: true, unique: true },
            submissionType: { type: String, enum: ['enquiry', 'feedback'], required: true },
            name: { type: String, default: null },
            email: { type: String, default: null },
            phone: { type: String, default: null },
            outletSlug: { type: String, required: true },
            category: { type: String, required: true },
            rating: { type: Number, default: null },
            message: { type: String, required: true },
            receivedAtIso: { type: String, required: true },
            receivedAtIst: { type: String, required: true },
          },
          { timestamps: true },
        )
        const model =
          mongoose.models.SukoonEnquiry ||
          mongoose.model('SukoonEnquiry', schema, 'enquiries')
        return {
          async saveEnquiry(record: AcceptedEnquiryRecord) {
            await model.create(record)
          },
        }
      })()
    : undefined

const sources = {
  menu: async () => (database ? await collections.menu.list() : seed.menu).map(publicMenu),
  outlets: async () => (database ? collections.outlets.list() : seed.outlets),
  gallery: async () => (database ? collections.gallery.list() : seed.gallery),
  settings: async () => {
    const settings = database ? (await collections.settings.list()).find(x => x.key === 'site') : seed.settings
    return settings ? { ...settings, trackingUrl: config.LEGACY_TRACKING_URL ?? settings.trackingUrl } : null
  },
}

const resource = z.enum(['menu', 'outlets', 'gallery', 'settings'])
const app = express()
app.disable('x-powered-by')

app.use((_request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('X-Frame-Options', 'SAMEORIGIN')
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self)')
  response.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; frame-src 'self' https://www.google.com; object-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
  )
  next()
})

app.get('/api/health', (_request, response) => {
  const ready = !database || mongoose.connection.readyState === 1
  response.status(ready ? 200 : 503).json({ ready, source: database ? 'mongodb' : 'seed' })
})

app.get('/api/content', async (_request, response) => {
  const [menu, outlets, gallery, settings] = await Promise.all([
    sources.menu(), sources.outlets(), sources.gallery(), sources.settings(),
  ])
  response.json({ menu, outlets, gallery, settings })
})

app.get('/api/enquiry', (_request, response) => {
  const result = getEnquiryStatusResponse(enquiryConfig, enquiryPersistence)
  for (const [k, v] of Object.entries(result.headers ?? {})) response.setHeader(k, v)
  response.status(result.status).json(result.body)
})

const enquiryJsonParser = express.json({
  limit: ENQUIRY_LIMITS.maxBodyBytes,
  type: 'application/json',
})

const handleExpressEnquiry = (forceType?: 'feedback') => [
  enquiryJsonParser,
  async (request: import('express').Request, response: import('express').Response) => {
    const result = await handleEnquirySubmission(
      {
        method: request.method,
        contentType: request.get('content-type'),
        origin: request.get('origin'),
        host: request.get('host'),
        clientIp: request.ip || request.socket.remoteAddress || 'unknown',
        parsedBody: request.body,
      },
      {
        config: enquiryConfig,
        persistence: enquiryPersistence,
        forceType,
      },
    )
    for (const [k, v] of Object.entries(result.headers ?? {})) response.setHeader(k, v)
    response.status(result.status).json(result.body)
  },
]

app.post('/api/enquiry', ...handleExpressEnquiry())
app.post('/api/feedback', ...handleExpressEnquiry('feedback'))

app.get('/api/:resource', async (request, response) => {
  const key = resource.safeParse(request.params.resource)
  if (!key.success) return response.status(404).json({ error: 'Unknown content resource' })
  response.json(await sources[key.data]())
})

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'Not found' })
})

const dist = resolve('dist')
const indexPath = resolve(dist, 'index.html')
const preview = existsSync(indexPath)
if (preview) {
  const indexHtml = readFileSync(indexPath, 'utf8').replace(
    '</head>',
    '  <meta name="sukoon-content-api" content="enabled" />\n  </head>',
  )
  app.use(express.static(dist, { index: false }))
  app.get('/services', (_request, response) => { response.redirect(308, '/about/') })
  const pages = [
    '/',
    '/about',
    '/gallery',
    '/menu',
    '/locate-us',
    '/locate-us/kanker',
    '/locate-us/raipur',
    '/locate-us/bhilai',
    '/locate-us/jagdalpur',
    '/contact',
    '/services',
    '/track-order',
  ]
  app.get(/.*/, (request, response) => {
    const path = request.path.replace(/\/$/, '') || '/'
    if (request.path.includes('.')) return response.sendStatus(404)
    response.status(pages.includes(path) ? 200 : 404).type('html').send(indexHtml)
  })
}

const reportError: import('express').ErrorRequestHandler = (error, _request, response, next) => {
  if (response.headersSent) return next(error)
  if (error && typeof error === 'object' && 'type' in error) {
    const errorType = String((error as { type?: unknown }).type)
    if (errorType === 'entity.too.large') {
      return response.status(413).json({
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Submission exceeds the maximum allowed size.',
      })
    }
    if (errorType === 'entity.parse.failed') {
      return response.status(400).json({
        ok: false,
        code: 'INVALID_JSON',
        message: 'Request body must be valid JSON.',
      })
    }
  }
  response.status(503).json({ error: 'Content is temporarily unavailable' })
}
app.use(reportError)
app.listen(config.PORT, config.HOST, () => console.info('Sukoon listening on port ' + config.PORT))

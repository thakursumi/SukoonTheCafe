# Contact Page Architecture — Phase 11

**Project:** Sukoon The Cafe  
**Route:** `/contact/` (preserved; supports optional `?outlet=<slug>` and `?mode=feedback` query parameters)  
**Design System:** Token-driven (`src/styles/tokens.css`), zero hardcoded colors in `src/styles/contact.css`

## 1. Page Structure & Section Map

| Order | Band | Component | Surface | Verified Data Source |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Editorial Contact Hero | `ContactHero` | `paper` (cream) | Authentic `window-seating.{avif,webp}` (`748×1024`), copy |
| 02 | Quick Contact Channels | `QuickContactCards` | `surface-secondary` | Online Enquiry, Private Feedback, verified Instagram (`@sukoonthecafeindia`), Find a Café |
| 03 | Enquiry & Feedback Studio | `ContactFormSection` | `paper` (cream) | Controlled form posting to `/api/enquiry` or `/api/feedback` |
| 04 | Outlet-Specific Contact Directory | `OutletContactsSection` | `surface-espresso` | Centralized `OUTLETS` + CMS merge (`src/data/outlets.ts`) |
| 05 | Frequently Asked Questions | `ContactFaqSection` | `paper` (cream) | 6 verified Q&As rendered via reusable `Accordion` |
| 06 | Social & Closing Conversion CTA | `ContactSocialAndClosing` | `surface-secondary` / `paper` | Verified Instagram link, `Cup` SVG, `Explore Menu` & `Find a Café` |

## 2. Files Created / Updated

- **Created:**
  - `shared/enquiry.ts` — Server-only Zod v4 schema, outlet/category constants, HTML escaping, CRLF stripping, IST formatting, email renderer.
  - `server/enquiryService.ts` — Shared framework-agnostic API logic (rate limiting, origin guard, body/type checks, honeypot, Resend HTTP fetch, HTTPS webhook, persistence adapter, honest `503` unconfigured fallback).
  - `api/enquiry.ts` — Vercel Node.js serverless handler (`GET` status, `POST` enquiry/feedback).
  - `api/feedback.ts` — Vercel Node.js serverless handler (`POST` forcing `submissionType: 'feedback'`).
  - `src/lib/enquiryValidation.ts` — Zero-dependency client validator mirroring `shared/enquiry.ts` (keeps `zod` strictly out of `dist/assets/`).
  - `src/components/contact/ContactSections.tsx` — Modular UI components for all 6 bands.
  - `src/styles/contact.css` — Responsive styles (`320px`–`1920px`), reduced-motion safe, zero hardcoded colors.
- **Updated:**
  - `src/pages/ContactPage.tsx` — Full page composition with `?mode=` & `?outlet=` sync.
  - `src/App.tsx` — Passes `content.outlets` and `content.settings?.instagram` into `ContactPage`.
  - `src/styles.css` — Imports `./styles/contact.css`.
  - `src/seo/routeMeta.ts` — Updated `/contact/` meta description while keeping canonical `/contact/` and `DEFAULT_OG_IMAGE`.
  - `server/index.ts` — Mounted `GET /api/enquiry`, `POST /api/enquiry`, `POST /api/feedback`, optional MongoDB `enquiries` persistence, and structured `400`/`413` body-parser error handling.
  - `tsconfig.json` — Added `"api"` to `include`.
  - `.env.example` — Documented all optional Phase 11 server-only and frontend build-time env vars.

## 3. Data Integrity & Zero-Fabrication Decisions

- **Quick Contact omissions:** Telephone, direct email, and WhatsApp cards are intentionally omitted until verified business destinations are provided by the owner.
- **Future business categories:** Corporate orders, events, group visits, partnerships, and franchise enquiries are intentionally NOT activated in `ENQUIRY_CATEGORIES` or `CLIENT_CATEGORY_OPTIONS` until approved by the owner. They can be added in both enum lists simultaneously once authorized.
- **Outlet contact info:** Reuses `src/data/outlets.ts` directly — zero duplication across components. Direct `tel:` links and operating hours render automatically only when `outlet.phone` / `outlet.hoursText` / `outlet.schedule` are populated.
- **SEO:** Unique title (`Contact | Sukoon The Cafe`), unique meta description, canonical URL `/contact/`, Open Graph & Twitter tags using `/media/og-sukoon.jpg`, semantic headings (`h1` → `h2` → `h3`), accessible landmarks, and internal navigation links.

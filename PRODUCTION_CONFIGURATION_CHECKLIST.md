# Production Configuration Checklist — Phase 15

## 1. Already Configured in Codebase

- [x] `vercel.json` rewrites cover all top-level SPA routes **and** all 4 branch pages (`/locate-us/{kanker,raipur,bhilai,jagdalpur}/?`).
- [x] `vercel.json` permanent `308` redirects `/services` → `/about/`.
- [x] Security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy: geolocation=(self)`).
- [x] Cache headers (`assets/` immutable 1y, `media/*.{avif,webp,jpg,jpeg,png,svg}` 7d SWR, `media/*.pdf` 1h revalidate, `api/*` `no-store`).
- [x] `api/enquiry.ts` and `api/feedback.ts` Vercel serverless endpoints (honest `503` until env vars are supplied).
- [x] `public/robots.txt` + `public/sitemap.xml` (10 exact trailing-slash URLs).
- [x] Branded 404 page (`src/pages/NotFoundPage.tsx`) + `ErrorBoundary.tsx` + `<Cup />` hero fallback.
- [x] Zero analytics/cookie tracking bloat (add privacy-safe analytics only with owner consent; never log form PII/email/phone in events).

## 2. Actions Required Before / During Final Production Launch

- [ ] **Untrack `node_modules/` from Git** (`.gitignore` already excludes it or needs adding) so Vercel / macOS / Linux / Windows builds cleanly via `npm ci`.
- [ ] **Upgrade `mongoose`** (`GHSA-5cx5-32j5-vrmm`) during clean `npm ci` / lockfile refresh.
- [ ] **Configure Vercel server-only env vars** for `/api/enquiry`: `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` (and optional `ENQUIRY_FEEDBACK_TO_EMAIL`, `ALLOWED_ORIGINS`), then set build var `VITE_ENABLE_ENQUIRY_API=true` and send one authorized test email.
- [ ] **Custom domain cutover** (e.g., `sukoonthecafe.com`): update `VITE_SITE_URL`, `public/sitemap.xml`, `public/robots.txt`, `index.html` canonical/JSON-LD URLs, and `ALLOWED_ORIGINS`.
- [ ] **Google Search Console:** Verify domain, submit `sitemap.xml`, inspect indexing status, and run Rich Results Test.
- [ ] **Live throttled PageSpeed Insights:** Check mobile/desktop scores on live Vercel deployment.
- [ ] **Owner content backlog:** Branch street addresses, `E.164` phones, operating hours, WhatsApp number, amenities, verified customer reviews, formal Privacy Policy & Terms, city-specific branch photos, menu PDF discrepancies (`ISS-021`, p.5 Maggi offset, `<1.5 MB` export), and vector logo master.
- [ ] **Distributed rate limit:** Enable Vercel Firewall rate limiting or Upstash/Redis KV if traffic scales.

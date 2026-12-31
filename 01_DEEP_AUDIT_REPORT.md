# Sukoon The Cafe — Deep Codebase & Site Audit Report (Phase 01)

**Audit Date:** 2026-12-30  
**Repository:** `/Users/sumitthakur/Documents/SukoonTheCafe`  
**Live Deployment:** https://sukoon-the-cafe-seven.vercel.app/  
**Phase Scope:** Phase 01 — Deep Codebase Audit, Architecture & Production Foundation

---

## 1. Executive Summary

Sukoon The Cafe is a React 19 + Vite 7 + TypeScript 5.9 SPA with an optional Express 5 + Mongoose 9 content API (`server/`). The live Vercel deployment serves static assets built from `src/` and `public/` **without** deploying the Express API backend.

The existing site preserves authentic brand assets (circular emblem, four real café photographs, ten-page PDF menu, four verified Google Maps pins/CID links, and Instagram profile) and has a clean, minimal codebase (~1,175 lines before Phase 01 refactor). However, our audit uncovered **critical repository hygiene defects** (`node_modules/` committed from Windows x64 breaking macOS builds), **live runtime defects** (`GET /api/content` 404 on every page load, raw Vercel 404 page, missing `/services/` 308 redirect on Vercel, missing `robots.txt`/`sitemap.xml`), **severe payload bloat** (981 KB raw / 286 KB gzip single JS chunk bundling `zod` v4 + `three` + `gsap` eagerly, plus an 8.0 MB menu PDF), **missing SEO/structured-data foundations**, **missing React error boundaries**, and **incomplete business data** requiring owner verification.

---

## 2. Technology Stack & Architecture Inventory

| Layer | Technology / Version | Notes |
| --- | --- | --- |
| Frontend UI | `react` 19.3.1, `react-dom` 19.3.1 | SPA rendered via `createRoot` |
| Routing | `react-router-dom` 7.18.7 | `BrowserRouter` with 7 public/utility routes |
| Build Tool | `vite` 7.3.8, `@vitejs/plugin-react` 5.x | Rollup-based production bundler |
| Language | `typescript` 5.9.3 (`strict: true`) | Shared types & Zod schemas |
| 3D / Motion | `three` 0.179.1, `gsap` 3.15.1 (`ScrollTrigger`, `ScrollToPlugin`) | Stationary Three.js cup + scroll-scrubbed camera dive |
| Backend (optional) | `express` 5.3.0, `mongoose` 9.13.1, `zod` 4.6.7 | Not deployed on Vercel static hosting |
| Hosting | Vercel (static SPA) | Configured via `vercel.json` |
| Local Node Engine | Declared `>=22.18.0`; host has `v20.20.2` | Native `.ts` execution in `server/` fails on Node 20 |

### Pre-Phase-01 File Map
- Config & docs: `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `vercel.json`, `index.html`, `README.md`, `HANDOFF.md`
- Frontend (`src/`): `main.tsx` (263 L), `Hero.tsx` (165 L), `cup-scene.ts` (102 L), `CafeDetails.tsx` (63 L), `GalleryPage.tsx` (20 L), `styles.css` (251 L), `gallery.css` (26 L)
- Shared (`shared/`): `content.ts` (79 L — mixed Zod schemas, types, seed data, and helpers)
- Backend (`server/`): `index.ts` (72 L), `collections.ts` (40 L), `seed.ts` (24 L)
- Public media (`public/media/`): `emblem.webp` (5.5 KB, 180×180), `counter.webp` (25 KB, 749×1024), `window-seating.webp` (46 KB, 748×1024), `coffee-wall.webp` (25 KB, 768×1024), `storefront.webp` (44 KB, 666×1024), `gallery-cafe-sketch.jpg` (390 KB, 1536×1024 — unused), `gallery-counter.svg` (2.7 KB), `grain.svg` (358 B), `full-menu.pdf` (8.0 MB / 8,371,662 B, 10 pages)

---

## 3. Codebase Audit by Dimension

| Dimension | Pre-Phase-01 Status | Key Findings |
| --- | --- | --- |
| Frontend architecture | Monolithic | `src/main.tsx` housed header, footer, gallery preview, outlets accordion, menu list, home sections, tracking, routing, and data fetch in one 263-line file. |
| Backend architecture | Clean, minimal | Express 5 + Mongoose 9 validates records via Zod on both seed and list; missing HTTP security headers. Not deployed on Vercel. |
| Dependencies & Security | Moderate risk | `npm audit` reports 1 **moderate** vulnerability in `mongoose` 9.13.1 (`__proto__` option injection advisory). No secrets found in source. `vercel.json` lacked security headers. |
| Repository hygiene | Critical | No `.gitignore`; **7,472 `node_modules/` files** (Windows x64) and **12 `dist/` files** are tracked in Git. Missing `.env.example`, `.editorconfig`, `.gitattributes`. Mixed CRLF/LF line endings. |
| Build process | Broken on macOS | `npm run build` fails on macOS ARM64 (`Cannot find module @rollup/rollup-darwin-arm64`) because committed `node_modules/` lacks Darwin ARM64 native binaries and POSIX `.bin` execute permissions. |
| Routing & Deployment | Partial | Valid SPA routes serve 200 on Vercel, but `/services/` does NOT 308-redirect to `/about/` on Vercel, invalid routes render Vercel's dark 404 page (triggering `/favicon.ico` 404), and `/api/*` returns 404. |
| Styling & Typography | Good base, minor debt | Clean CSS variables, but Google Fonts used render-blocking `@import` without `&display=swap`. Dead contradictory `.hero::before` rules. Caramel-on-cream (`#976544` / `#f4e4ca`) contrast is `3.94:1` (fails AA normal text). |
| Media & Assets | Mixed | WebP photos are well compressed (`25–46 KB`) but low-res (`≤768px` wide) and lack food photography. `full-menu.pdf` is **8.0 MB**. `gallery-cafe-sketch.jpg` (390 KB) is unused. |
| WebGL / Three.js | Fragile on restricted GPUs | No `isWebGLAvailable()` pre-check before `new THREE.WebGLRenderer()`, no `visibilitychange` guard, no zero-dimension resize guard, `Cup` SVG coupled to `Hero.tsx` (pulling `three`+`gsap` into initial load). |
| Error Handling | Weak | No React `ErrorBoundary`. `Tracking` called `new URL(url)` without `try/catch`. |
| Accessibility | Strong baseline, gaps | Clear focus rings and heading order; however `Skip to content` overlapped the logo when focused, Gallery lacked keyboard-closable lightbox (`HANDOFF.md` mismatch), external links lacked `rel="noopener noreferrer"` and new-tab hints, `Instagram↗` lacked spacing, mobile dropdown duplicated `Outlets`. |
| SEO | Weak | Identical 656-byte `index.html` served on all routes with repeated description, zero canonical tags, zero `og:*` / Twitter tags, zero JSON-LD, missing `robots.txt` and `sitemap.xml`. |
| Performance | Suboptimal initial JS | Single 981 KB raw (286 KB gzip) JS chunk containing `three` (485 KB), `gsap` (118 KB), and server-only `zod` (86 KB). Hashed assets served with `max-age=0, must-revalidate`. |

---

## 4. Complete Route Audit (Live Vercel Baseline)

Tested via Chrome DevTools (desktop `1440×900`, tablet `768×1024`, mobile `375×812`) and HTTP header checks:

| Route | HTTP | Server HTML Title / Meta | Verified Observations |
| --- | --- | --- | --- |
| `/` | 200 | Static 656 B SPA shell | `/api/content` 404 console error. Hero cup rendered visually static with no WebGL errors. Tall empty padding in Story section. Homepage `"At the coffee counter"` blank cream before scroll (`loading="lazy"`). 4 outlet accordions render Google Maps embeds cleanly (`"Chhattisgarh"` only). |
| `/about/` | 200 | Same static shell | Moka pot SVG + 4 paragraphs + closing quote. Zero photos. Active nav link underlined. `/api/content` 404. |
| `/menu/` | 200 | Same static shell | PDF CTA + inline `<details>` iframe (`full-menu.pdf`, 10 pages with prices). Double GET fetch on expand + `Permissions policy violation: unload is not allowed in this document.` (browser PDF viewer). 2-column grid leaves blank space beneath `"From the kitchen"`. No prices in HTML list. |
| `/gallery/` | 200 | Same static shell | 4 authentic WebPs over `gallery-counter.svg`. Loaded cleanly (not blank initially). No lightbox when clicked. `/api/content` 404. |
| `/locate-us/` | 200 | Same static shell | 4 city accordions sync with `?city=`. Verified Google Maps pins, CID links, and Directions links. Only `"Chhattisgarh"` displayed — no street address, phone, or hours. `/api/content` 404. |
| `/contact/` | 200 | Same static shell | 1 sentence + 2 links (`/locate-us/`, Instagram). No form, email, phone, map, or hours. `/api/content` 404. |
| `/services/` | 200 (Vercel) | Same static shell | Client-side redirects to `/about/`; missing server-side 308 redirect on Vercel (Express has 308). |
| `/track-order/` | 200 | Same static shell | Fallback copy shown when `LEGACY_TRACKING_URL` is unset. |
| `/this-route-does-not-exist` | 404 | Vercel default dark 404 | Shows Vercel developer error page + triggers `/favicon.ico` 404. |

---

## 5. Independent Verification of Previous Live Audit Findings

| # | Previous Finding | Classification | Evidence |
| --- | --- | --- | --- |
| 1 | Weak homepage hero visual impact | **Confirmed** | Large serif title + minimal geometric cup on flat cream `#f4e4ca`; lacks editorial café photography or atmospheric depth. |
| 2 | Missing prominent hero conversion CTAs | **Confirmed** | Hero contains only `Skip intro ↓`; no `Explore Menu` or `Find a Café` button in hero viewport. |
| 3 | Excessive empty sections | **Confirmed** | Tall vertical dark-brown padding in `#story`, sparse whitespace below menu card, and unbalanced 2-col `/menu/` grid. |
| 4 | Limited food photography | **Confirmed** | Zero food/beverage photographs in `public/media/` — only 4 architectural/interior/storefront photos. |
| 5 | Basic digital menu; prices mainly in PDF | **Confirmed** | HTML lists 8 broad items with zero prices; itemized dishes & INR prices exist only inside 8.0 MB `full-menu.pdf` (10 pages). |
| 6 | Gallery images initially blank before loading | **Partially confirmed** | Confirmed on **homepage** preview (`loading="lazy"` rendered blank cream box until scrolled into view); **not reproduced** on `/gallery/` (all 4 photos loaded cleanly on desktop & mobile). |
| 7 | Only four existing gallery photographs | **Confirmed** | Exactly 4 real WebP photos in `public/media/` and `shared/seed.ts`. (`gallery-cafe-sketch.jpg` is an unused illustration.) |
| 8 | Basic outlet accordions | **Confirmed** | Minimal single-open buttons with compact 400×225 iframe where Google's footer slightly overlapped labels. |
| 9 | Limited outlet contact information | **Confirmed** | All 4 outlets display only `"Chhattisgarh"`; street address, phone, email, and opening hours are absent (**requires owner verification**). |
| 10 | Underdeveloped contact page | **Confirmed** | One sentence + two links; no form, phone, email, address, hours, or map. |
| 11 | Repeated meta descriptions | **Confirmed** | Identical static `meta[name="description"]` returned for all routes; JS never updated it. |
| 12 | Missing canonical tags | **Confirmed** | Absent in static HTML and never injected by JS. |
| 13 | Missing Open Graph metadata | **Confirmed** | Zero `og:*` or `twitter:*` tags in HTML or JS. |
| 14 | Local business structured data not detected | **Confirmed** | Zero `application/ld+json` blocks anywhere. |
| 15 | WebGL context creation errors in GPU-restricted browser | **Environment-specific (code risk confirmed)** | Not reproduced in standard Chrome DevTools session, but `src/cup-scene.ts` lacked any pre-check before `new THREE.WebGLRenderer()`, which emits console errors when GPU/WebGL creation fails. |

---

## 6. Business Data Requiring Owner Verification

Never invent these values. Confirm with Sukoon ownership before adding to `shared/seed.ts` or MongoDB:

1. **Outlets (Kanker, Raipur, Bhilai, Jagdalpur):** Exact street addresses, landmarks, PIN codes, opening/closing hours (weekday vs weekend), verified phone numbers (international `+91...` format), and optional outlet-specific email addresses.
2. **Photo-to-outlet attribution:** Confirm which city each of the 4 existing WebP photos (`counter`, `window-seating`, `coffee-wall`, `storefront`) belongs to.
3. **Menu discrepancy between HTML seed and `full-menu.pdf`:**
   - HTML seed lists **`Pesto pasta`**, **`Soups`**, and **`Mocktails`**.
   - Extracted text of `public/media/full-menu.pdf` (10 pages) contains pizzas, sandwiches, Chinese (noodles/fried rice/starters), fries/nachos/burgers/wraps, pastas (Alfredo, Arrabiata, Pink Sauce, Spaghetti, Aglio e Olio), Maggie, garlic breads/toast, brownies/lava, waffles, tiramisu, hot chocolate, espresso classics, specials, affogato, cold coffee, cold brew, manual brews, iced lattes, frappes, matcha, thick shakes, and iced tea — **no explicit mention** of `Pesto pasta`, `Soups`, or `Mocktails`. Confirm whether those items are currently served or retired.
   - Verify whether prices in `full-menu.pdf` apply uniformly across all 4 cities (and whether GST is inclusive or extra) before digitizing them with `priceVerified: true`.
4. **Food & outlet photography:** High-resolution interior, exterior, coffee, and food photography (`≥1600px` wide) plus confirmation of rights/usage for `gallery-cafe-sketch.jpg`.
5. **Legacy WordPress features (`HANDOFF.md`):** Confirm whether franchise enquiry form and WooCommerce `LEGACY_TRACKING_URL` (`sukoonthecafe.com/track-order/`) are still active before domain cutover.
6. **Production domain:** Confirm when DNS cuts over from `sukoon-the-cafe-seven.vercel.app` to `sukoonthecafe.com` so canonicals, `robots.txt`, `sitemap.xml`, and `VITE_SITE_URL` can be updated together.
7. **Brand copy / contact email:** General business email, WhatsApp/inquiry number, and social handles beyond Instagram (`@sukoonthecafeindia`).

---

## 7. Prioritized Roadmap — Remaining 15 Phases (02–16)

| Phase | Title | Priority | Core Deliverable |
| --- | --- | --- | --- |
| **02** | Brand Design System & Editorial Typography | P0 | Apply "Slow Living" palette tokens (`#F4E4CA`, `#382319`, `#A67350`, `#D6B07A`, `#73785D` + AA text derivatives), type scale, surface textures, button/card primitives, and self-hosted/optimized fonts. |
| **03** | Navigation, Header & Footer Redesign | P0 | Refined desktop/mobile navigation (add Contact access on desktop, polished mobile drawer via Radix Dialog/Sheet or accessible pattern, refined footer with verified links). |
| **04** | Cinematic Homepage Hero & Conversion CTAs | P0 | High-impact editorial hero with prominent `Explore Menu` and `Find a Café` CTAs, subtle atmospheric depth, and graceful WebGL/SVG fallback. |
| **05** | Brand Storytelling & Asymmetrical Editorial Sections | P1 | Re-pace homepage rhythm (eliminate empty vertical voids), integrate `gallery-cafe-sketch.jpg` (if approved) and verified photography into asymmetrical layouts. |
| **06** | Interactive Digital Menu & PDF Optimization | P0 | Compress `full-menu.pdf` (target `<1.5 MB`), digitize verified menu categories/items/prices from owner-approved PDF with category tabs, search, dietary tags, and `priceVerified` gating. |
| **07** | Menu Visuals & Signature Highlights Showcase | P1 | Showcase verified food/coffee photography and signature curated picks using Embla Carousel / editorial cards. |
| **08** | Gallery Experience & Visual Media Pipeline | P1 | Expand gallery with owner-supplied high-res photos (`srcset` AVIF/WebP), city filtering, masonry/editorial layout, and enhanced lightbox keyboard/swipe support. |
| **09** | Multi-Outlet Locator & City Landing Architecture | P0 | Upgrade Kanker/Raipur/Bhilai/Jagdalpur cards with verified addresses, hours, `tel:` CTAs, directions, city filter/deep links, and optional per-city URL routes + interactive map UX. |
| **10** | Contact, Franchise & Order Tracking Flows | P1 | Full Contact page with verified outlet info, inquiry form (with backend/email/spam protection once destination confirmed), optional franchise inquiry flow, and verified order tracking handoff. |
| **11** | Motion Choreography & Micro-Interactions | P2 | Cohesive Motion/GSAP scroll choreography (no scroll hijacking), subtle transitions, page rhythm, strictly honoring `prefers-reduced-motion`. |
| **12** | Technical SEO, Pre-rendering & Local Schema | P0 | Build-time prerendering/SSG per route (unique server HTML `<head>` for crawlers!), per-city `CafeOrCoffeeShop` JSON-LD with verified NAP/hours/geo, custom domain canonicals & sitemap. |
| **13** | Performance & Core Web Vitals Optimization | P1 | Asset compression, responsive image pipeline, font subsetting/preloading, optional lightweight Three.js shader/replacement evaluation, target LCP <2.5s / CLS <0.1 / INP <200ms. |
| **14** | Accessibility (WCAG 2.2 AA) & Cross-Browser QA | P0 | Full keyboard, screen reader, contrast, touch target, zoom (200%), Chrome/Safari/Firefox/Edge verification across `320px–1920px`. |
| **15** | Security, Backend Hardening & Repo Cleanup | P1 | Untrack `node_modules/` & `dist/`, upgrade `mongoose` (fix moderate audit CVE) with MongoDB staging tests, deploy/verify API or static CMS workflow, add CSP headers (report-only → enforce). |
| **16** | Production Launch, Monitoring & Handover | P0 | Custom domain cutover, legacy WordPress redirect check, analytics/error monitoring setup (privacy-safe), final QA regression checklist, and owner CMS runbook. |

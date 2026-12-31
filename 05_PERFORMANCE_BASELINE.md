# Sukoon The Cafe — Performance Baseline & Phase 01 Comparison (Phase 01)

*All metrics below are directly measured from repository artifacts, Vite build output, HTTP response headers, and Chrome DevTools checks on 2026-12-30. No scores or Core Web Vitals are fabricated.*

---

## 1. JavaScript & CSS Bundle Comparison

| Asset / Metric | Pre-Phase-01 Baseline (Live & Local) | Post-Phase-01 Local Build | Delta |
| --- | --- | --- | --- |
| Critical JS loaded on `/` (raw) | **981,084 B** (1 monolithic chunk) | **286,983 B** (`index` + `react` + `router`) | **−694,101 B (−70.7%)** |
| Critical JS loaded on `/` (gzip) | **286,207 B** | **92,487 B** | **−193,720 B (−67.7%)** |
| `zod` v4 in client bundle | **86,173 B raw / 24,742 B gzip** | **0 B** (eliminated) | **−100%** |
| `three` chunk (raw / gzip) | Eager: 484,706 B / 121,714 B | Async only: 484,706 B / 121,213 B | **Deferred off critical path** |
| `gsap` chunk (raw / gzip) | Eager: 118,115 B / 46,653 B | Async only: 118,793 B / 46,818 B | **Deferred off critical path** |
| `cup-scene` chunk (raw / gzip) | Eager (inside main chunk) | Async only: 2,328 B / 1,293 B | **Deferred off critical path** |
| Core CSS (`index-*.css`) | 13,960 B raw / 4,301 B gzip | 14,976 B raw / 4,465 B gzip | +164 B gzip (tokens, skip-link, a11y) |
| Route CSS (`GalleryPage-*.css`) | Merged in core CSS | 1,794 B raw / 777 B gzip (lazy) | Code-split |
| Inner route JS chunks | Bundled eagerly | `0.28–3.70 KB` raw each (lazy) | Route-split |
| `dist/index.html` | 656 B raw / 396 B gzip | 3,436 B raw / 1,073 B gzip | +677 B gzip (OG, Twitter, canonical, JSON-LD, fonts) |
| `modulepreload` on `/` | None (single giant file) | `react` + `router` only | Clean vendor caching |

### Per-Chunk Breakdown (Post-Phase-01 `vite build`)

| Output File | Raw Bytes | Gzip Bytes | Load Timing |
| --- | --- | --- | --- |
| `dist/assets/index-CwN_v2JJ.js` | 25,978 | 9,333 | Initial (critical) |
| `dist/assets/react-CrowJ5J7.js` | 221,699 | 68,908 | Initial (cached vendor) |
| `dist/assets/router-DZ6EgXOO.js` | 39,306 | 14,246 | Initial (cached vendor) |
| `dist/assets/index-Diid1kTf.css` | 14,976 | 4,465 | Initial (critical) |
| `dist/assets/three-DOyMKHX8.js` | 484,706 | 121,213 | Lazy (WebGL + motion only) |
| `dist/assets/gsap-o9_pInE7.js` | 118,793 | 46,818 | Lazy (WebGL + motion only) |
| `dist/assets/cup-scene-BJv3KUBZ.js` | 2,328 | 1,293 | Lazy (WebGL + motion only) |
| `dist/assets/AboutPage-CiVHG2Di.js` | 3,704 | 1,754 | Lazy (`/about/`) |
| `dist/assets/GalleryPage-Dyj_Y8ou.js` | 2,238 | 1,006 | Lazy (`/gallery/`) |
| `dist/assets/GalleryPage-CccQ847r.css` | 1,794 | 777 | Lazy (`/gallery/`) |
| `dist/assets/MenuPage-BONItmGS.js` | 696 | 453 | Lazy (`/menu/`) |
| `dist/assets/TrackOrderPage-Ba51PPdu.js` | 657 | 425 | Lazy (`/track-order/`) |
| `dist/assets/ContactPage-DcHCqzch.js` | 516 | 355 | Lazy (`/contact/`) |
| `dist/assets/NotFoundPage-Ccie32cp.js` | 516 | 352 | Lazy (`*`) |
| `dist/assets/LocateUsPage-birZA-I9.js` | 278 | 246 | Lazy (`/locate-us/`) |
| `dist/assets/PageShell-BFdbiapm.js` | 224 | 200 | Shared lazy inner routes |

---

## 2. Static Media Asset Baseline (`public/media/`)

| File | Format & Dimensions | Disk Size | Usage Status | Optimization Opportunity |
| --- | --- | --- | --- | --- |
| `full-menu.pdf` | PDF (10 pages) | **8,371,662 B (8.0 MB)** | `/menu/` CTA + conditional iframe | **Critical Phase 06 target**: compress images/fonts to `<1.5 MB` + digitize items into HTML. |
| `gallery-cafe-sketch.jpg` | JPEG `1536×1024` | 399,214 B (390 KB) | **Unused** | Convert to WebP (~90–140 KB) if adopted in Phase 05, or remove from `public/media/`. |
| `window-seating.webp` | WebP `748×1024` | 46,714 B (46 KB) | Gallery + `og:image` | Well compressed; higher-res source (`≥1600px`) needed for hero/desktop spread. |
| `storefront.webp` | WebP `666×1024` | 44,686 B (44 KB) | Gallery | Well compressed; higher-res source recommended for Phase 08. |
| `counter.webp` | WebP `749×1024` | 25,662 B (25 KB) | Home preview + Gallery | Well compressed; higher-res source recommended for Phase 08. |
| `coffee-wall.webp` | WebP `768×1024` | 25,348 B (25 KB) | Gallery | Well compressed; higher-res source recommended for Phase 08. |
| `emblem.webp` | WebP `180×180` | 5,642 B (5.5 KB) | Header, Footer, Favicon | Compact; consider SVG vector emblem if owner provides master file. |
| `gallery-counter.svg` | SVG (`1200×640`) | 2,715 B (1.2 KB gz) | `/gallery/` background | Very lightweight. |
| `grain.svg` | SVG (`220×220`) | 358 B (276 B gz) | `.paper` texture | Tiny SVG; note SVG `<feTurbulence>` filter can add slight paint cost on low-end GPUs (benchmark in Phase 13). |

---

## 3. Caching, Render-Blocking Resources & Network Baseline

| Check | Live Baseline (Pre-Deploy) | Phase 01 Fix |
| --- | --- | --- |
| `/assets/*` `Cache-Control` | `public, max-age=0, must-revalidate` | Configured `public, max-age=31536000, immutable` in `vercel.json` |
| `/media/*` images `Cache-Control` | `public, max-age=0, must-revalidate` | Configured `public, max-age=604800, stale-while-revalidate=86400` |
| `/media/*.pdf` `Cache-Control` | `public, max-age=0, must-revalidate` | Configured `public, max-age=3600, must-revalidate` |
| Google Fonts loading | Render-blocking CSS `@import` without `&display=swap` | `<link rel="preconnect">` + `<link rel="stylesheet">` with `&display=swap` in `index.html` |
| Cold-load `/api/content` request | HTTP `404` on **every** page load on Vercel | Eliminated on static deployments (`meta[name="sukoon-content-api"]` opt-in) |
| Menu PDF iframe loading | Mounted inside closed `<details>`; double GET on expand | Conditionally mounted only when `<details>` is opened |

---

## 4. Chrome DevTools / Lighthouse Snapshot Baseline

*Only categories returned by the Chrome DevTools snapshot tool during the live audit of `https://sukoon-the-cafe-seven.vercel.app/` (desktop) are recorded:*

| Category | Observed Score (Desktop Live) | Notes |
| --- | --- | --- |
| Accessibility | 100 | Automated checks only (manual QA still caught `Skip to content` logo overlap, contrast on `.emblem-text`, missing lightbox, missing new-tab hints). |
| Best Practices | 100 | Automated snapshot (note `/api/content` 404 still fired on load). |
| SEO | 100 | Automated snapshot (manual audit confirmed repeated descriptions, missing canonical, OG tags, JSON-LD, `robots.txt`, `sitemap.xml`). |
| Agentic Browsing | 100 (35 passed, 0 failed) | Recorded in Chrome DevTools desktop audit. |
| **Performance Score** | **Not measured** | Chrome DevTools MCP snapshot excluded Lighthouse Performance score in this session. |
| **LCP / CLS / INP / TTFB / FCP** | **Not measured** | `evaluate_script` is denied by environment policy; run full Lighthouse CLI / WebPageTest in Phase 13 after deploying Phase 01 changes. |

---

## 5. Recommended Phase 13 Benchmark Targets (Post-Redesign)

- Performance Lighthouse (Mobile Slow 4G): `≥ 90`
- LCP: `≤ 2.5 s`
- CLS: `≤ 0.1`
- INP: `≤ 200 ms`
- Initial JS on `/`: `< 120 KB gzip` (already achieved at **92.5 KB gzip**!)
- Menu PDF: `< 1.5 MB` (down from **8.0 MB**)
- Zero console errors / zero 404 network requests on every route

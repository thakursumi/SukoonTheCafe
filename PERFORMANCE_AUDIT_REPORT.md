# Performance Audit Report — Phase 15

**Environment:** Local loopback HTTP server serving production `dist/` in headless Chromium (`chromium-1255`, unthrottled macOS ARM64).  
**Field vs. Lab Distinction:** All figures below are **laboratory loopback measurements** (no CrUX / real-user field `INP` data exists yet because the site is pre-cutover / low traffic).

## 1. Key Performance Optimizations Verified

- **Route-level lazy loading:** 8 lazy route chunks (`MenuPage`, `AboutPage`, `GalleryPage`, `LocateUsPage`, `OutletDetailPage`, `ContactPage`, `TrackOrderPage`, `NotFoundPage`).
- **LCP asset discipline:** Homepage hero uses responsive AVIF + WebP `<picture>` with `fetchPriority="high"` and `decoding="sync"`. We intentionally did **not** add a global hero `<link rel="preload">` inside `index.html` so direct QR-menu landings on `/menu/` never waste mobile bandwidth downloading the homepage hero image.
- **Lazy Google Maps & PDF:** Google Maps embeds load strictly on `/locate-us/` and `/locate-us/:slug/` (`loading="lazy"`); `full-menu.pdf` (`8.0 MB`) never fetches until expanded or clicked.
- **Zero idle JS animation loops:** Passive `scroll` + `scheduleRaf()` + `IntersectionObserver` offscreen/hidden-tab pausing on `Hero` and `Footer`.
- **Edge caching (`vercel.json`):** Added **`avif`** to `/media/` cache header (`public, max-age=604800, stale-while-revalidate=86400`), hashed `/assets/` (`immutable`, 1 year), `/media/*.pdf` (`max-age=3600, must-revalidate`), and `/api/*` (`no-store`).
- **CLS root-cause fix (`src/styles.css`):** `.loading-state` previously inherited `min-height: calc(80svh - var(--header))`, letting the dark espresso footer sit in the bottom `20%` of the viewport until lazy chunks mounted (`CLS 0.14–0.24`). Setting `.loading-state { min-height: calc(100svh - var(--header)); }` eliminated the shift across all 6 inner routes (**max `CLS 0.0369`**, **8/14 measurements `<= 0.001`**).

## 2. Post-Fix Lab Web Vitals Summary

- **Homepage (`/`):** Mobile `FCP 496 ms`, `LCP 544 ms`, `CLS 0`; Desktop `FCP 352 ms`, `LCP 408 ms`, `CLS 0.005`.
- **All 7 indexable routes:** Mobile `LCP 544–896 ms` / `CLS 0–0.0369`; Desktop `LCP 408–616 ms` / `CLS 0–0.0328`.
- **Unavoidable caveat:** Unthrottled loopback latency does not represent throttled 4G Indian mobile RTT; re-run PageSpeed Insights (`pagespeed.web.dev`) against the live Vercel URL after deployment cutover for throttled lab scores + eventual CrUX field `INP`.

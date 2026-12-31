# Sukoon The Cafe — Hero Performance Report (Phase 04)

*All byte counts below are directly measured from `vite build` output, `gzip -c`, and `ls -la` on 2026-12-30. No Lighthouse or Core Web Vitals scores are fabricated.*

---

## 1. JavaScript & CSS Payload Comparison

| Metric | Original Live Baseline | Phase 03 (Lazy WebGL/GSAP) | Phase 04 (Sketch Editorial) | Phase 04 Final (Photorealistic Cup) | Change vs Baseline |
| --- | --- | --- | --- | --- | --- |
| **Initial critical JS on `/` (raw)** | `981,084 B` | `292,900 B` | `293,991 B` | **`295,931 B`** (`index`+`react`+`router`) | **−685,153 B (−69.8%)** |
| **Initial critical JS on `/` (gzip)** | `286,207 B` | `94,030 B` | `93,598 B` | **`94,276 B`** | **−191,931 B (−67.1%)** |
| **Total site JS, all routes (raw)** | `981,084 B` | `901,729 B` | `302,630 B` | **`304,760 B`** | **−676,324 B (−68.9%)** |
| **Total site JS, all routes (gzip)** | `286,207 B` | `264,552 B` | `~98,059 B` | **`99,076 B`** | **−187,131 B (−65.4%)** |
| `three` chunk | `484.71 kB` eager | `484.71 kB` async | `0 B` | **`0 B` (excluded)** | **−100%** |
| `gsap` chunk | `118.79 kB` eager | `118.79 kB` async | `0 B` | **`0 B` (excluded)** | **−100%** |
| `zod` chunk | `86.17 kB` eager | `0 B` | `0 B` | **`0 B` (excluded)** | **−100%** |
| Core CSS (`index-CaVSS3V6.css`) | `13.96 kB` (`4.30 kB` gz) | `48.17 kB` (`10.09 kB` gz) | `51.27 kB` (`10.60 kB` gz) | **`60,165 B` (`12,281 B` gz)** | Complete design system + nav + hero cinema |
| Gallery CSS | bundled | bundled | `2,317 B` (`952 B` gz) | **`2,317 B` (`952 B` gz)** | Lazy-loaded on `/gallery/` only |
| Vite build time | — | `1.38s` | `0.81s` | **`916ms`** (78 modules) | Fast reproducible build |

*Exact final critical chunks (`gzip -c`):*
- `react-CrowJ5J7.js`: `221,699 B` raw / `68,908 B` gzip
- `router-DZ6EgXOO.js`: `39,306 B` raw / `14,246 B` gzip
- `index-C_zL1MDW.js`: `34,926 B` raw / `11,122 B` gzip

*Forbidden-code scan (`grep -rlE "(ZodError|zod/v4|THREE\.WebGLRenderer|ScrollTrigger|hero-editorial)" dist/assets/`):* **zero matches.**

---

## 2. Hero Media Weight Comparison

| Viewport Slot | Earlier Sketch Hero (Removed) | Phase 04 Final Cup Hero (AVIF) | WebP Fallback | Saving vs Sketch |
| --- | --- | --- | --- | --- |
| Desktop high/wide | `175.1 KB` (`1536w` AVIF) | **`76.7 KB`** (`hero-cup-1344.avif`) | `96.2 KB` | **−56.2%** |
| Compact desktop | `103.6 KB` (`1200w` AVIF) | **`41.6 KB`** (`hero-cup-960.avif`) | `51.5 KB` | **−59.8%** |
| Narrow fallback | `47.5 KB` (`800w` AVIF) | **`19.1 KB`** (`hero-cup-640.avif`) | `24.4 KB` | **−59.8%** |
| Mobile / Tablet (`756w`) | `67.9 KB` (`800w` AVIF) | **`45.9 KB`** (`hero-cup-mobile-756.avif`) | `56.8 KB` | **−32.4%** |
| Small Mobile (`540w`) | — | **`24.8 KB`** (`hero-cup-mobile-540.avif`) | `28.3 KB` | New ultra-light slot |

*Live Chrome DevTools verification confirmed:*
- Clean `1440×900` DPR 1 reload fetched **only** `hero-cup-1344.avif` (`200`, `image/avif`, `76.7 KB` on disk).
- Clean `390×844` DPR 2 load fetched **only** `hero-cup-mobile-756.avif` (`200`, `image/avif`, `45.9 KB` on disk).
- Zero `/api/content` 404 requests and zero `full-menu.pdf` requests on `/` or `/menu/` pre-expand.

---

## 3. LCP, CLS & Runtime Efficiency Design

- **Instant LCP paint:** Hero `<img>` uses `fetchPriority="high"` and `decoding="sync"` with **no `opacity: 0` entrance delay** (subtle `scale(1.055 → 1)` cinema settle only), ensuring pixels paint immediately upon decode.
- **No global SPA preload leak:** Intentionally avoided `<link rel="preload">` in the shared SPA `index.html` so subroutes (`/menu/`, `/gallery/`, `/about/`, `/locate-us/`, `/contact/`) do not trigger unused-preload console warnings. (Per-route prerendering in Phase 12 can emit a scoped `/` preload.)
- **Zero CLS:** Explicit `width={1344} height={756}` on `<img>`, desktop `min-height`, and mobile/tablet `aspect-ratio: 1 / 1` reserve layout before image bytes arrive.
- **Idle CPU/GPU protection:** Zero WebGL contexts, zero continuous JS `rAF` loops; `IntersectionObserver` + `visibilitychange` pause all CSS ambient loops when offscreen or hidden; `prefers-reduced-motion: reduce` removes scroll/resize listeners completely.

---

## 4. Measurement Limitations (Unverified Metrics)

- **Throttled CWV / Lighthouse:** Field/lab `LCP`, `CLS`, `INP`, and Lighthouse Performance scores were **not measured** in this environment (`evaluate_script` is disallowed by Chrome DevTools MCP policy, and the local Node preview server sends `transfer-encoding: chunked` without gzip/brotli or `Content-Length`). Benchmark after deploying Phase 04 to Vercel using Lighthouse / PageSpeed Insights / WebPageTest.

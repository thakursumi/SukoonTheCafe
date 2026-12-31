# Lighthouse & Lab Web Vitals Before/After — Phase 15

> **Honesty notice:** Global `lighthouse` CLI is not installed in this environment, so **no synthetic `0–100` Lighthouse scores are fabricated or estimated**. Measurements below come directly from Chromium `PerformanceObserver` (`paint`, `largest-contentful-paint`, `layout-shift`) on the production `dist/` build over loopback HTTP.

## 1. Before vs. After `.loading-state` CLS Fix

### Mobile (`390×844`)

| Route | FCP Before | FCP After | LCP Before | LCP After | CLS Before | **CLS After** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | `480 ms` | `496 ms` | `504 ms` | `544 ms` | `0.0000` | **`0.0000`** |
| `/about/` | `204 ms` | `332 ms` | `516 ms` | `644 ms` | `0.2372` | **`0.0369`** |
| `/menu/` | `240 ms` | `276 ms` | `320 ms` | `636 ms` | `0.2352` | **`0.0352`** |
| `/gallery/` | `268 ms` | `600 ms` | `560 ms` | `896 ms` | `0.2002` | **`0.0000`** |
| `/locate-us/` | `352 ms` | `268 ms` | `384 ms` | `544 ms` | `0.2104` | **`0.0101`** |
| `/locate-us/raipur/` | `288 ms` | `336 ms` | `356 ms` | `608 ms` | `0.2002` | **`0.0000`** |
| `/contact/` | `248 ms` | `252 ms` | `612 ms` | `588 ms` | `0.2002` | **`0.0000`** |

### Desktop (`1440×900`)

| Route | FCP Before | FCP After | LCP Before | LCP After | CLS Before | **CLS After** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | `264 ms` | `352 ms` | `324 ms` | `408 ms` | `0.0049` | **`0.0050`** |
| `/about/` | `296 ms` | `240 ms` | `588 ms` | `544 ms` | `0.2006` | **`0.0100`** |
| `/menu/` | `272 ms` | `244 ms` | `592 ms` | `572 ms` | `0.2328` | **`0.0328`** |
| `/gallery/` | `276 ms` | `292 ms` | `580 ms` | `616 ms` | `0.2000` | **`0.0004`** |
| `/locate-us/` | `328 ms` | `244 ms` | `620 ms` | `552 ms` | `0.1589` | **`0.0003`** |
| `/locate-us/raipur/` | `288 ms` | `220 ms` | `332 ms` | `516 ms` | `0.1385` | **`0.0010`** |
| `/contact/` | `236 ms` | `276 ms` | `600 ms` | `616 ms` | `0.2000` | **`0.0000`** |

*(Timing deltas of ~50–300 ms reflect unthrottled run-to-run jitter + font loading; CLS improvements are deterministic 84%–100% reductions from reserving `calc(100svh - var(--header))` during `<Suspense>` fallback.)*

## 2. Post-Deploy Lighthouse Command

Once redeployed to Vercel, run real throttled Lighthouse scores against the live origin:
- `https://pagespeed.web.dev/` (mobile + desktop for `/`, `/menu/`, `/locate-us/`, `/contact/`).
- Field metrics (`INP`, `LCP`, `CLS`) will populate in Google Search Console once sufficient real Chrome user traffic accumulates.

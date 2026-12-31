# Sukoon The Cafe — Phase 01 Verification Report

**Verification Date:** 2026-12-30  
**Build Target:** `dist/` generated via `vite build` after `tsc --noEmit`  
**Local Preview Server:** `http://127.0.0.1:4178/` (stopped cleanly after QA)

---

## 1. Automated Build, Type-Check & Unit Verification

| Check | Command / Method | Result |
| --- | --- | --- |
| TypeScript strict check | `npm run check` (`tsc --noEmit`) | **PASS** — 0 errors |
| Production Vite build | `vite build` (with external Darwin ARM64 `@rollup`/`@esbuild` native binaries in scratch dir — `node_modules/` untouched) | **PASS** — built in `1.39s`, 17 output assets |
| `zod` eliminated from client bundle | `grep -rlE "(ZodError|zod/v4)" dist/assets/` | **PASS** — 0 matches |
| No stale imports after refactor | `grep` for old flat module paths in `src/` | **PASS** — 0 matches |
| Config & JSON-LD validation | `JSON.parse` on `vercel.json`, `tsconfig.json`, `package.json`, and `dist/index.html` JSON-LD | **PASS** — valid JSON; `CafeOrCoffeeShop`, 4 cities |
| `publicMenu()` price gate unit check | Executed via `esbuild` transform | **PASS** — strips unverified prices, keeps verified prices |
| `isExternalHttpsUrl()` unit check | Executed via `esbuild` transform | **PASS** — rejects malformed URLs, `http://`, and same-origin URLs without throwing |
| `shared/content.ts` Zod schema check | Bundled & executed against `seed` | **PASS** — validated 8 menu items, 4 outlets, 4 gallery items, 1 settings; rejected `priceVerified: true` without amount |
| Secret scan across source/config | Regex scan for credentials/URIs/keys | **PASS** — no secrets exposed (`README.md` contains localhost example URI only) |
| `npm run build` on macOS without scratch binaries | Direct `npm run build` | **KNOWN FAIL (ISS-001)** — `Cannot find module @rollup/rollup-darwin-arm64` because Windows x64 `node_modules/` is committed to Git |
| `server/index.ts` under Node 20.20.2 | Direct `node server/index.ts` | **KNOWN FAIL (ISS-009)** — requires Node `>=22.18.0` for native `.ts` execution |

---

## 2. Final Bundle Output (`vite build` after QA polish)

- `dist/index.html`: `3.44 kB` (`1.06 kB` gzip) — preloads **only** `react` and `router`
- Initial critical JS (`index` + `react` + `router`): **`286.99 kB` raw / `92.52 kB` gzip** (down from **`981.08 kB` raw / `286.21 kB` gzip** — **−70.7% raw / −67.7% gzip**)
- Core CSS: `15.44 kB` (`4.55 kB` gzip); Gallery CSS (lazy): `1.80 kB` (`0.76 kB` gzip)
- Async WebGL/motion chunks (loaded only when WebGL is available & reduced motion is off): `three` (`484.71 kB`), `gsap` (`118.79 kB`), `cup-scene` (`2.33 kB`)
- Lazy route chunks: `0.22–3.70 kB` raw each

---

## 3. Local Browser QA Verification (Chrome DevTools, `http://127.0.0.1:4178/`)

| Test Area | Result | Evidence |
| --- | --- | --- |
| Cold load `/` — `/api/content` 404 | **PASS** | 0 requests to `/api/content`; 18 total requests, all 200/304 |
| Cold load `/` — console & WebGL errors | **PASS** | `<no console messages found>` (0 errors, 0 WebGL errors) |
| `Skip to content` unfocused | **PASS** | Completely hidden with zero top-edge peek on desktop, mobile, `/gallery/`, and `/menu/` (verified after CSS `clip-path` fix in `recording_4.mp4` `00:00`) |
| `Skip to content` focused (`Tab`) | **PASS** | Appears cleanly below sticky header hairline with zero logo overlap (`recording_4.mp4` `00:20`) |
| Homepage gallery preview | **PASS** | Warm beige `.photo-frame` placeholder before scroll; `/media/counter.webp` loads HTTP `200` on scroll |
| `/gallery/` photos & lightbox | **PASS** | All 4 photos loaded cleanly (0 console messages). Click opened `<dialog>` (`1 / 4`), Next moved to `2 / 4`, `Escape` closed dialog & returned focus to trigger #2. `Close ×` gap confirmed clean (`recording_5.mp4` `00:20`) |
| `/menu/` conditional PDF iframe | **PASS (with browser caveat)** | **0** PDF fetches before expanding `▸ Read the menu here`; `PDF · 8 MB` note & disclosure triangle visible (`recording_5.mp4` `00:44`). On expand, Chromium's built-in PDF viewer still issues 2 GET requests (`200`) and logs `Permissions policy violation: unload is not allowed in this document.` (PDFium viewer internals, outside app JS) |
| `/locate-us/?city=kanker` | **PASS** | Query param syncs; Google Map iframe (`480×260` max) renders cleanly with **no overlap** between `Google` logo and bottom legal bar. External links verified with `target="_blank" rel="noopener noreferrer"` in source |
| Footer `Instagram ↗` spacing | **PASS** | Proper spacing before `↗`, matching all other arrow links |
| `/about/`, `/contact/`, `/track-order/` | **PASS** | All render cleanly with 0 console messages; `/about/` readable at `320px` and `375px` with pour rail |
| `/services/` redirect | **PASS (client)** | Redirects to `/about/`; server-side `308` added to `vercel.json` (verify post-redeploy) |
| `/this-route-does-not-exist` | **PASS (SPA fallback)** | Branded Sukoon `"Page unavailable"` view with recovery links; `public/404.html` added for Vercel static HTTP `404` (verify post-redeploy) |
| Mobile dropdown (`375px`) | **PASS** | Duplicate `Outlets` removed — shows only `Our Story`, `Gallery`, `Contact` |
| `"Crafted with love,"` spacing (`390px`) | **PASS** | Clean ~20–24px vertical breathing room below divider |

---

## 4. Responsiveness Sweep Summary (9 Viewports)

| Viewport | Route | Observation |
| --- | --- | --- |
| `320×568` | `/`, `/about/` | `/about/` clean with zero overflow. On `/`, rendered video frame (`recording_4.mp4` `00:46`) shows `Sukoon`, `Menu`, `Find a Café`, `⋯`, title, and cup completely inside the viewport with zero clipping. Note: the browser QA subagent's static screenshot report flagged right-edge clipping at `320px` and `375px` — **discrepancy logged for numeric `scrollWidth === innerWidth` verification in Phase 14** because `evaluate_script` is denied in this environment. |
| `375×812` | `/`, `/about/` | `/about/` clean. On `/`, rendered video frames (`recording_4.mp4` `01:13`, `01:40`) show full header, `⋯`, opened dropdown (`Our Story`, `Gallery`, `Contact`), title, and cup fitting inside the frame. Same screenshot vs video discrepancy noted for numeric verification. |
| `390×844` | `/` | **PASS** — clean, zero overflow, comfortable spacing |
| `430×932` | `/` | **PASS** — clean, zero overflow |
| `768×1024` | `/` | **PASS** — desktop nav fits cleanly, zero overflow |
| `1024×768` | `/` | **PASS** — single-row nav & footer, all 5 break items in 1 row |
| `1280×800` | `/` | **PASS** — clean, balanced, zero overflow |
| `1440×900` | `/` | **PASS** — clean, balanced, zero overflow |
| `1920×1080` | `/` | **PASS** — clean, centered, zero overflow |

---

## 5. Browser Coverage & Known Limitations

- **Verified:** Google Chrome (desktop & emulated viewports).
- **Not verified (unavailable / policy-restricted):**
  - **Firefox** & **Microsoft Edge**: not installed on this macOS host (only Chrome and Safari installed).
  - **Safari**: installed on host, not automated by Chrome DevTools MCP (verify manually before launch / Phase 14).
  - **Programmatic DOM checks** (`evaluate_script` denied by user policy): numeric `scrollWidth > innerWidth`, `img.naturalWidth`/`naturalHeight` in live DOM, runtime-mutated `<head>` tags inspection, and Lighthouse Performance/CWV scores (LCP/CLS/INP).
  - **Express + MongoDB runtime**: not executed locally because host runs Node `20.20.2` (project declares `>=22.18.0`) and no MongoDB URI is configured.
  - **Live Vercel redeploy**: Phase 01 changes are local and uncommitted; `vercel.json` redirects/headers, `public/404.html`, `robots.txt`, and `sitemap.xml` still need live verification after deployment.

---

## 6. Deployment Compatibility & Security Check

- No secrets or credentials committed or added.
- `vercel.json` validated as strict JSON; compatible with Vercel static SPA hosting.
- `dist/` rebuilt cleanly; `public/404.html`, `public/robots.txt`, and `public/sitemap.xml` all present in `dist/`.
- Remember before deploying: run `git rm -r --cached node_modules dist` (after owner approval) so Vercel installs clean platform-native dependencies from `package-lock.json`.

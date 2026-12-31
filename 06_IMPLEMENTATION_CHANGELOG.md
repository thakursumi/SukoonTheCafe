# Sukoon The Cafe — Phase 01 Implementation Changelog

All changes preserve existing verified business facts, copy, routes, Google Maps pins/CIDs, authentic café photographs, and the 10-page menu PDF. No new npm dependencies were added. No complete visual redesign was performed in Phase 01.

---

## 1. Added Files

### Repository & Deployment Hygiene
- `.gitignore` — ignores `node_modules/`, `dist/`, `.vercel/`, `.env*` (except `.env.example`), logs, OS, and editor files.
- `.env.example` — documents `HOST`, `PORT`, `MONGODB_URI`, `REQUIRE_DATABASE`, `LEGACY_TRACKING_URL`, `VITE_ENABLE_API`, and `VITE_SITE_URL` with zero secrets.
- `.editorconfig` — enforces UTF-8, LF, 2-space indentation, final newline.
- `.gitattributes` — normalizes text line endings to LF and marks binary media assets.
- `public/robots.txt` — crawl rules and sitemap URL (`https://sukoon-the-cafe-seven.vercel.app/sitemap.xml`).
- `public/sitemap.xml` — lists the 6 indexable public routes.
- `public/404.html` — branded Sukoon HTTP 404 page (`noindex, follow`, emblem favicon, recovery links) replacing Vercel's dark default error screen.

### Decoupled Shared Data Layer
- `shared/types.ts` — pure TypeScript interfaces (`EntryMeta`, `GalleryImage`, `MenuItem`, `Outlet`, `Settings`, `Content`, `PageContent`), `menuHighlights`, and `publicMenu()` (zero `zod` import).
- `shared/seed.ts` — verified checked-in seed content preserved verbatim from original `shared/content.ts`.

### Modular Frontend Foundation
- `src/App.tsx` — root router with `React.lazy` route splitting, `Suspense` fallback, `ErrorBoundary`, `SeoHead`, and focus/hash scroll management.
- `src/data/routes.ts` — single source of truth for route paths and `MENU_PDF_URL`.
- `src/data/useSiteContent.ts` — fetches `/api/content` only when `<meta name="sukoon-content-api" content="enabled">` (injected by Express) or `VITE_ENABLE_API=true`; validates payload shape without Zod.
- `src/seo/routeMeta.ts` — unique `title`, `description`, `path`, `robots`, and `ogImage` per route.
- `src/seo/SeoHead.tsx` — updates `<title>`, `description`, `robots`, `canonical`, `og:*`, and `twitter:*` on route navigation.
- `src/lib/webgl.ts` — detached-canvas WebGL capability probe preventing Three.js console errors in GPU-restricted environments.
- `src/lib/cup-scene.ts` — migrated from `src/cup-scene.ts` with `failIfMajorPerformanceCaveat: false`, zero-dimension resize guard, `disposed` flag, and full material array disposal.
- `src/lib/motion.ts` — reduced-motion query constant/helper, `scheduleRaf` throttle helper, and editorial motion tokens.
- `src/lib/urls.ts` — safe `isExternalHttpsUrl()` validator catching malformed URLs.
- `src/styles/tokens.css` — active tokens plus Phase 02 "Slow Living" semantic palette tokens (`--palette-cream`, `--palette-espresso`, `--palette-latte`, `--palette-caramel`, `--palette-olive`) and WCAG AA text-safe derivatives (`--palette-latte-text`, `--palette-olive-text`).
- `src/components/ui/Cup.tsx` — static SVG cup decoupled from `Hero.tsx` (breaks `three`/`gsap` coupling).
- `src/components/ui/Emblem.tsx` — circular brand emblem with Devanagari fallback.
- `src/components/ui/TextLink.tsx` — internal `TextLink` and safe `ExternalLink` (`target="_blank" rel="noopener noreferrer"`, arrow spacing, `.sr-only` notice).
- `src/components/ui/ErrorBoundary.tsx` — React error boundary with reload & home recovery UI.
- `src/components/ui/LoadingState.tsx` — accessible Suspense fallback (`role="status"`).
- `src/components/layout/Header.tsx` — sticky header with deduplicated mobile dropdown (removed redundant `Outlets` item).
- `src/components/layout/Footer.tsx` — footer using `ExternalLink` for Instagram.
- `src/components/layout/PageShell.tsx` — shared inner-page shell.
- `src/components/hero/Hero.tsx` — dynamically imports `cup-scene` + `gsap` only when WebGL is available and reduced motion is off; adds `document.hidden` visibility handling.
- `src/components/story/CoffeeBreaks.tsx` — extracted occasion strip.
- `src/components/story/PourStory.tsx` — scroll story refactored to use `scheduleRaf` and respect `prefers-reduced-motion` in JS.
- `src/components/menu/MenuList.tsx` — extracted menu highlights and category list preserving `priceVerified` gating.
- `src/components/gallery/Photo.tsx` — warm placeholder frame + smooth decode opacity fade-in.
- `src/components/locations/CityPicker.tsx` — extracted URL-synced outlet accordions using safe `ExternalLink`.
- `src/pages/HomePage.tsx`, `AboutPage.tsx`, `MenuPage.tsx`, `GalleryPage.tsx`, `LocateUsPage.tsx`, `ContactPage.tsx`, `TrackOrderPage.tsx`, `NotFoundPage.tsx` — lazy route pages; `MenuPage` mounts PDF `<iframe>` conditionally on `<details>` toggle with `PDF · 8 MB` note; `GalleryPage` adds accessible native `<dialog>` lightbox (Escape/Prev/Next/Close/focus-return) and `loading="eager"` for the 4 small gallery WebPs.

---

## 2. Modified Files

- `shared/content.ts` — keeps Zod schemas and re-exports types/seed/helpers from `./types.ts` and `./seed.ts` for full backend compatibility.
- `server/index.ts` — adds HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`) and injects `<meta name="sukoon-content-api" content="enabled">` into served `index.html`.
- `vercel.json` — adds permanent 308 redirects (`/services` and `/services/` → `/about/`), security headers, immutable `/assets/*` caching, media caching, and PDF cache headers (removed redundant `/services` rewrite).
- `vite.config.ts` — adds Rollup `manualChunks` (`react`, `router`, `three`, `gsap`).
- `index.html` — adds canonical link, Open Graph & Twitter tags, `apple-touch-icon`, verified-only `CafeOrCoffeeShop` JSON-LD, and Google Fonts `<link rel="preconnect">` + `&display=swap`.
- `src/main.tsx` — streamlined to root mount with `StrictMode` + `ErrorBoundary` + `BrowserRouter` + `App`.
- `src/styles.css` — imports `./styles/tokens.css`; removes render-blocking font `@import` and dead `.hero::before` rules; fixes `Skip to content` focus overlap; improves `.emblem-text` contrast (`5.31:1`); adds `.sr-only`, `.photo-frame`, `44px` touch targets, larger `.map-preview` (`480×260`), `4/5` `.gallery-preview` aspect ratio, tighter mobile `.pour-story` rail margin, and slightly cleaner 375px header spacing.
- `src/gallery.css` — adds accessible native `<dialog>` lightbox styling.
- `dist/*` — rebuilt production output from `vite build` (note: `dist/` remains tracked until owner runs `git rm -r --cached dist`).

---

## 3. Removed (Superseded) Files

Confirmed zero remaining imports via `grep`:
- `src/Hero.tsx` → moved to `src/components/hero/Hero.tsx` + `src/components/ui/Cup.tsx`
- `src/cup-scene.ts` → moved to `src/lib/cup-scene.ts`
- `src/CafeDetails.tsx` → split into `src/components/story/CoffeeBreaks.tsx` and `src/components/story/PourStory.tsx`
- `src/GalleryPage.tsx` → split into `src/components/gallery/Photo.tsx` and `src/pages/GalleryPage.tsx`

---

## 4. Untouched (Preserved) Files

- `public/media/*` — all 9 original media files preserved verbatim (`emblem.webp`, `counter.webp`, `window-seating.webp`, `coffee-wall.webp`, `storefront.webp`, `gallery-cafe-sketch.jpg`, `gallery-counter.svg`, `grain.svg`, `full-menu.pdf`).
- `server/collections.ts`, `server/seed.ts` — untouched; verified schema compatibility via `tsc --noEmit` and Zod unit check.
- `package.json`, `package-lock.json`, `tsconfig.json`, `README.md`, `HANDOFF.md` — untouched. (`node_modules/` on disk left strictly untouched.)

---

## 5. Rollback & Owner Repo Cleanup

- **Revert Phase 01 changes:** Standard `git restore` / `git clean` on edited/added files (no history rewritten, no commits created).
- **Recommended one-time owner cleanup (after review):**
  ```sh
  git rm -r --cached node_modules dist
  git commit -m "Stop tracking node_modules and dist"
  ```
  Then verify Vercel installs dependencies cleanly from `package-lock.json` and runs `npm run build`.

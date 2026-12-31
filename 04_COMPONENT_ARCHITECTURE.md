# Sukoon The Cafe — Scalable Component Architecture (Phase 01)

## 1. Architecture Principles

1. **Zero unnecessary framework migration** — stays on React 19 + Vite 7 + TypeScript 5.9 + React Router 7 + Express 5 + Mongoose 9.
2. **Strict client/server boundary** — browser code never imports `zod` or server modules. Types & seed live in dependency-free `shared/types.ts` and `shared/seed.ts`; Zod validation wraps them in `shared/content.ts`.
3. **Lazy by default** — inner routes are code-split via `React.lazy`; heavy WebGL/motion engines (`three`, `gsap`) are dynamically imported ONLY when `prefers-reduced-motion` is off AND WebGL is verified available.
4. **Fail-safe UX** — `ErrorBoundary` wraps both app root and `<Routes>`, `isExternalHttpsUrl()` guards `URL` parsing, and WebGL falls back silently to crisp vector SVG artwork.
5. **Verified-data-only contract** — unverified prices are stripped by `publicMenu()`; absent outlet fields remain omitted rather than filled with placeholders or invented data.

---

## 2. Implemented Phase 01 Directory Structure

```text
SukoonTheCafe/
├── .editorconfig                    # Consistent LF & 2-space formatting
├── .env.example                     # Safe environment variable template
├── .gitattributes                   # Line-ending & binary asset rules
├── .gitignore                       # Ignores node_modules, dist, .env*, .vercel
├── index.html                       # Fonts preconnect/swap, OG/Twitter, canonical, JSON-LD
├── vercel.json                      # 308 /services redirect, security & cache headers
├── vite.config.ts                   # Vendor manualChunks (react, router, three, gsap)
├── public/
│   ├── 404.html                     # Branded HTTP 404 page (no Vercel dark error screen)
│   ├── robots.txt                   # Crawl rules + sitemap pointer
│   ├── sitemap.xml                  # Public indexable routes
│   └── media/                       # Preserved authentic assets & full-menu.pdf
├── shared/
│   ├── types.ts                     # Pure TS interfaces, menuHighlights, publicMenu()
│   ├── seed.ts                      # Verified checked-in business content
│   └── content.ts                   # Server Zod schemas + re-exports for backend compat
├── server/
│   ├── index.ts                     # Express 5 API + security headers + API meta injection
│   ├── collections.ts               # Mongoose 9 models with Zod validation
│   └── seed.ts                      # Idempotent MongoDB seeder
└── src/
    ├── main.tsx                     # Root mount wrapped in StrictMode + ErrorBoundary
    ├── App.tsx                      # Router, lazy routes, focus/hash scroll, ErrorBoundary
    ├── gallery.css                  # Gallery room & native <dialog> lightbox styles
    ├── styles.css                   # Core layout, components, responsive & reduced-motion CSS
    ├── styles/
    │   └── tokens.css               # Active tokens + Phase 02 "Slow Living" palette & AA tokens
    ├── data/
    │   ├── routes.ts                # Single source of truth for paths & MENU_PDF_URL
    │   └── useSiteContent.ts        # Opt-in /api/content hook (zero 404s on static Vercel)
    ├── seo/
    │   ├── routeMeta.ts             # Unique title, description, path, robots, ogImage per route
    │   └── SeoHead.tsx              # Runtime <head> synchronizer (canonical, OG, Twitter, robots)
    ├── lib/
    │   ├── webgl.ts                 # Detached-canvas WebGL capability probe
    │   ├── cup-scene.ts             # Three.js cup scene with guards & full disposal
    │   ├── motion.ts                # Reduced-motion query, rAF throttle, motion tokens
    │   └── urls.ts                  # Safe isExternalHttpsUrl() validator
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx           # Sticky masthead, fixed skip-link, mobile drawer
    │   │   ├── Footer.tsx           # Footer links + accessible external Instagram link
    │   │   └── PageShell.tsx        # Shared inner-page wrapper
    │   ├── ui/
    │   │   ├── Cup.tsx              # Decoupled static SVG cup (zero three/gsap dependency)
    │   │   ├── Emblem.tsx           # Brand emblem with accessible Devanagari fallback
    │   │   ├── TextLink.tsx         # Internal TextLink & safe ExternalLink helpers
    │   │   ├── ErrorBoundary.tsx    # Graceful React error recovery UI
    │   │   └── LoadingState.tsx     # Accessible Suspense route fallback
    │   ├── hero/
    │   │   └── Hero.tsx             # Lazy-loads three/gsap behind WebGL & motion guards
    │   ├── story/
    │   │   ├── CoffeeBreaks.tsx     # "What brings you in?" occasion strip
    │   │   └── PourStory.tsx        # rAF-throttled scroll story respecting reduced motion
    │   ├── menu/
    │   │   └── MenuList.tsx         # Category nav, highlight card, priceVerified gate
    │   ├── gallery/
    │   │   └── Photo.tsx            # Warm placeholder frame + async decode fade-in
    │   └── locations/
    │       └── CityPicker.tsx       # URL-synced single-open city accordions + map preview
    └── pages/
        ├── HomePage.tsx             # Eager primary landing route
        ├── AboutPage.tsx            # Lazy route (/about/)
        ├── MenuPage.tsx             # Lazy route (/menu/) with conditional PDF iframe
        ├── GalleryPage.tsx          # Lazy route (/gallery/) with native <dialog> lightbox
        ├── LocateUsPage.tsx         # Lazy route (/locate-us/)
        ├── ContactPage.tsx          # Lazy route (/contact/)
        ├── TrackOrderPage.tsx       # Lazy route (/track-order/)
        └── NotFoundPage.tsx         # Lazy fallback (*)
```

---

## 3. Data Flow & API Detection Architecture

```mermaid
flowchart LR
  Seed["shared/seed.ts (Verified baseline)"] --> Hook["src/data/useSiteContent.ts"]
  Express["server/index.ts"] -->|"Injects meta[sukoon-content-api=enabled]"| HTML["Served index.html"]
  HTML -->|"API enabled?"| Hook
  Hook -->|"Yes (Express or VITE_ENABLE_API=true)"| API["GET /api/content"]
  API --> Mongo["MongoDB (optional)"]
  API --> Seed
  Hook -->|"No (static Vercel)"| Seed
```

- **Why this matters:** Static Vercel hosting emits **zero** `/api/content` 404 console errors, while Express + MongoDB deployments automatically hydrate live database content with zero extra frontend rebuild flags.

---

## 4. WebGL & Motion Foundation

```mermaid
flowchart TD
  Mount["Hero mounts"] --> CheckRM{"prefers-reduced-motion?"}
  CheckRM -->|Yes| Static["Render crisp Cup SVG (0 KB Three/GSAP loaded)"]
  CheckRM -->|No| CheckGL{"isWebGLAvailable() probe"}
  CheckGL -->|No| Static
  CheckGL -->|Yes| Import["Dynamic import: cup-scene + gsap + ScrollTrigger + ScrollToPlugin"]
  Import --> Init["Init WebGLRenderer + IntersectionObserver + visibilitychange"]
  Init --> Lost{"webglcontextlost or runtime error?"}
  Lost -->|Yes| Dispose["Remove listeners, kill timeline, dispose meshes/renderer"] --> Static
  Lost -->|No| Active["Scrubbed 3D cup scroll choreography"]
```

---

## 5. Planned Growth Slots (Phases 02–16)

- **`src/components/ui/`**: Add Button, Badge, Card, Sheet/Drawer, Tabs, and Input primitives (optionally backed by modular Radix UI).
- **`src/components/menu/`**: Add `MenuSearch`, `MenuFilters`, `MenuCard`, and `DietaryBadge` once verified menu data is digitized.
- **`src/components/gallery/`**: Add responsive `srcset` picture helpers and optional city filter bar once high-res outlet photos arrive.
- **`src/components/locations/`**: Add `OutletCard`, `OpenStatusBadge` (strictly derived from verified IST hours), and city sub-routes (`/locate-us/raipur/`, etc.).
- **`src/lib/responsive.ts`**: Add breakpoint tokens/hooks only if JS-driven responsive behavior (e.g., carousel/drawer) requires them — prefer CSS media/container queries first.
- **Build-time prerendering (`scripts/prerender.ts`)**: Generate per-route static HTML files in Phase 12 so search engines and social scrapers receive unique `<head>` tags and structured data without executing JS.

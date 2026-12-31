# Technical SEO Report — Phase 15

## 1. Per-Route Metadata Verification (Chromium DOM Audit)

| Route | Title | Desc Len | Canonical URL | `og:image` | JSON-LD Types |
| :--- | :--- | :---: | :--- | :---: | :--- |
| `/` | `Sukoon The Cafe \| Chhattisgarh` | `117` | `https://sukoon-the-cafe-seven.vercel.app/` | Yes | `WebSite`, `Organization`, `CafeOrCoffeeShop` |
| `/about/` | `Our Story \| Sukoon The Cafe` | `136` | `https://sukoon-the-cafe-seven.vercel.app/about/` | Yes | Base `@graph` + `BreadcrumbList` |
| `/menu/` | `Menu \| Sukoon The Cafe` | `130` | `https://sukoon-the-cafe-seven.vercel.app/menu/` | Yes | Base `@graph` + `BreadcrumbList` |
| `/gallery/` | `Inside Sukoon \| Sukoon The Cafe` | `185` | `https://sukoon-the-cafe-seven.vercel.app/gallery/` | Yes | Base `@graph` + `BreadcrumbList` |
| `/locate-us/` | `Find a Café \| Sukoon The Cafe` | `101` | `https://sukoon-the-cafe-seven.vercel.app/locate-us/` | Yes | Base `@graph` + `BreadcrumbList` |
| `/locate-us/raipur/` | `Sukoon The Cafe Raipur \| Chhattisgarh` | `112` | `https://sukoon-the-cafe-seven.vercel.app/locate-us/raipur/` | Yes | Base `@graph` + branch `CafeOrCoffeeShop` + `BreadcrumbList` |
| `/contact/` | `Contact \| Sukoon The Cafe` | `146` | `https://sukoon-the-cafe-seven.vercel.app/contact/` | Yes | Base `@graph` + `BreadcrumbList` |

- **Non-indexable:** `/track-order/` and `/404` emit `robots="noindex, follow"`.
- **Social sharing asset:** `public/media/og-sukoon.jpg` (`1200×630` mozjpeg, `87.7 KB`) with `og:image:width`, `og:image:height`, `og:image:alt`, and `summary_large_image` Twitter card.
- **Heading hierarchy:** Exactly **1 `<h1>`** per audited route.

## 2. Critical Routing Fix Applied (`vercel.json` & `server/index.ts`)

- **Fixed P0 soft-404 / hard-404 risk:** Added rewrite `/locate-us/:city((?:kanker|raipur|bhilai|jagdalpur)/?)` → `/index.html` in `vercel.json` and added all 4 branch routes to `pages` in `server/index.ts`. Previously, direct visits to any branch URL in `sitemap.xml` would have returned `404` on Vercel and Express!
- **Branded 404 recovery:** Rebuilt `src/pages/NotFoundPage.tsx` with `<Cup />`, clear `404 · Page Unavailable` label, and `Back to Sukoon`, `Explore Menu`, and `Find a Café` buttons.
- **Robots & Sitemap:** `public/robots.txt` allows `/` and disallows `/api/`, referencing `sitemap.xml` (`10` exact trailing-slash URLs).

## 3. Search Console & Indexing Note

- **Indexing is NOT claimed as completed.** Once deployed to the final production domain (update `VITE_SITE_URL`, `sitemap.xml`, `robots.txt`, and `ALLOWED_ORIGINS`), verify ownership in Google Search Console and submit `sitemap.xml`.
- **SPA Prerender Tradeoff:** Metadata updates client-side via `SeoHead.tsx` for inner routes; `index.html` carries default homepage metadata. For non-JS social link crawlers (WhatsApp/Facebook previews on inner routes), static prerendering (`vite-ssg` or per-route HTML shell generation) is recommended in a future phase.

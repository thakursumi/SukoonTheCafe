# Structured Data Validation — Phase 15

## 1. Schemas Implemented

| Location | Schema Types | Validation Status |
| :--- | :--- | :--- |
| `index.html` (`#sukoon-structured-data`) | `@graph`: `WebSite`, `Organization`, `CafeOrCoffeeShop` (`areaServed`: 4 cities, `hasMenu`, `logo`, `image`, `sameAs`) | **Valid JSON parsed cleanly** in build check & Chromium audit |
| `SeoHead.tsx` (`#sukoon-breadcrumb-jsonld`) | `BreadcrumbList` (`Home → Page` or `Home → Find a Café → City`) on all indexable inner routes | **Valid JSON parsed cleanly** on all 6 inner routes |
| `SeoHead.tsx` (`#sukoon-outlet-jsonld`) | Per-branch `CafeOrCoffeeShop` with `GeoCoordinates`, `PostalAddress`, `hasMenu`, `hasMap`, `sameAs` | **Valid JSON parsed cleanly** on `/locate-us/:slug/` |

## 2. Zero-Fabrication Verification

- **No `aggregateRating` / `review` markup** (zero verified customer reviews exist yet).
- **No fabricated `streetAddress`, `telephone`, or `openingHours`** fields emitted.
- **No `Menu` / `MenuItem` pricing microdata with invented GST/nutrition claims.** (Optional future enhancement: emit verified `Menu` + `MenuSection` + `MenuItem` INR offers once owner confirms tax-inclusive status.)
- **Pre-launch check:** Test the live deployed URLs in Google Rich Results Test (`https://search.google.com/test/rich-results`) and Schema Markup Validator after Vercel redeployment.

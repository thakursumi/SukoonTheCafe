# Responsive Image & Art Direction Report — Phase 14

## 1. Responsive Assets Delivered & Verified

- **Hero (`Hero.tsx`):** `<picture>` switches at `(max-width: 959px)` between portrait/square mobile crops (`hero-cup-mobile-{540,756}.{avif,webp}`) and wide desktop masters (`hero-cup-{640,960,1344}.{avif,webp}`) with `sizes`, explicit `width`/`height`, `fetchPriority="high"`, `decoding="sync"`, and `<Cup />` SVG error fallback.
- **Gallery (`GalleryPage.tsx`):** Serves `avifSrcSet` / `webpSrcSet` + `sizes` matched to masonry spans (`wide`: `66vw`, standard: `32vw`, mobile: `94vw`), immediate `opacity: 1` rendering (**fixed `RSP-001`**), explicit dimensions (`window-seating` `748×1024`, `counter` `749×1024`, `coffee-wall` `768×1024`, `storefront` `666×1024`), and `object-fit: cover` inside aspect-ratio frames.
- **Menu, Story, Homepage, Contact, Locator:** Explicit `width`/`height`, AVIF + WebP `<picture>` fallbacks, zero broken eager images across all 200 viewport checks (`brokenImages: []`).

## 2. Outstanding Media Follow-Ups (From Phase 06)

- High-resolution city-specific outlet photos (`Kanker`, `Raipur`, `Bhilai`, `Jagdalpur`) remain pending owner supply.
- Full menu PDF (`public/media/full-menu.pdf`) remains `8.0 MB` (secondary opt-in download/iframe — recommend `<1.5 MB` owner export).

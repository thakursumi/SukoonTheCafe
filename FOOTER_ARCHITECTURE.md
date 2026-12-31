# Footer Architecture — Phase 12

**Component:** `src/components/layout/Footer.tsx`  
**Stylesheet:** `src/styles/footer.css` (imported via `src/styles.css`)  
**Data Sources:** `src/data/brand.ts`, `src/data/routes.ts`, `src/data/outlets.ts`

## 1. Visual Composition

A warm deep-espresso final chapter (`--surface-dark-deep`, `#2A1912`) contrasting cleanly against cream/warm page endings with WCAG AA/AAA text tokens (`--palette-cream` `11.81:1`, `--palette-cream-muted` `9.65:1`, `--palette-caramel` `7.28:1`). Zero hardcoded colors.

- **Top editorial grid:** Brand identity column (`Emblem`, `Sukoon THE CAFE`, brand statement, `Explore Menu` & `Find a Café` buttons) + 3 semantic `<nav>` groups.
- **Creative brand centerpiece:** Oversized editorial `Sukoon` wordmark (`clamp(3.6rem, 15.5vw, 12.5rem)`) paired with Devanagari `सुकून` (`Noto Sans Devanagari`) and a gentle CSS-only animated `SteamWisp` (`prefers-reduced-motion` safe, zero WebGL).
- **Subtle background texture:** Faint `CoffeeRingMark` SVG watermark (`opacity: 0.08`, `pointer-events: none`).
- **Bottom legal bar:** Dynamic copyright year (`© {year} Sukoon The Cafe · Chhattisgarh, India`), honest inline `POLICY_DISCLOSURE`, and accessible `Back to top` button (`smooth` scroll respecting `prefers-reduced-motion`).

## 2. Navigation Groups

| Group | Links | Destination Source |
| :--- | :--- | :--- |
| **Explore** | Home, Our Story, Menu, Gallery, Find a Café, Contact | `FOOTER_EXPLORE_LINKS` (`src/data/routes.ts`) |
| **Our Cafés** | Kanker, Raipur, Bhilai, Jagdalpur | `OUTLETS` (`src/data/outlets.ts`) → `/locate-us/:slug/` |
| **Connect** | Instagram (`@sukoonthecafeindia`), Send an Enquiry (`/contact/#enquiry-form`), Share Feedback (`/contact/?mode=feedback`), plus conditional email / phone / WhatsApp / Privacy Policy / Terms | `BRAND` (`src/data/brand.ts`) |

- **Zero placeholder links:** `verifiedEmail`, `verifiedPhone`, `verifiedWhatsApp`, `privacyPolicyUrl`, and `termsUrl` remain `undefined` and omitted from the DOM until owner-confirmed.
- **Accessibility:** `<footer>` landmark, 3 labeled `<nav>` elements, `aria-hidden="true"` on decorative wordmark/ring/steam, descriptive `aria-label` on external Instagram link, `>= 40px` desktop / `44px` mobile link touch targets, visible `:focus-visible` rings.

## 3. Responsive Breakpoints

- **`>=1025px` (laptop–1920px):** 2-column top (`1.35fr / 2fr`) with 3-column nav grid; horizontal wordmark band.
- **`721px–1024px` (tablet):** Brand column stacked above 3-column nav grid.
- **`481px–720px` (large mobile):** 2-column nav grid; wordmark and steam badge stack cleanly.
- **`<=480px` (320px–480px mobile):** Single-column nav grid, full-width CTAs, `44px` touch targets, stacked copyright + `Back to top`, safe-area bottom inset.

## 4. Mobile Floating Quick-Action Bar Decision

A persistent floating bottom action bar was **intentionally omitted**. The site already provides a sticky `64px` top header with `Find a Café`, a full-screen `MobileNavDrawer` containing `Find a Café` and `Explore Menu`, and sticky category rails on `/menu/` and `/gallery/`. A bottom bar would obstruct form inputs on `/contact/` and reduce reading space on `320×568` screens.

# Sukoon The Cafe — Navigation Architecture (Phase 03)

## 1. Single Source of Truth

All navigation links derive from [src/data/routes.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/data/routes.ts):

- `primaryNavItems`:
  1. **Home** (`/`, `end: true`)
  2. **Our Story** (`/about/`)
  3. **Menu** (`/menu/`)
  4. **Gallery** (`/gallery/`)
  5. **Contact** (`/contact/`)
- `primaryCta`: **Find a Café** (`/locate-us/`)
- Legacy/utility routes preserved: `/services/` (308/replace redirect → `/about/`), `/track-order/`, wildcard `*` (`NotFoundPage` + static `public/404.html`).
- **Conversion priority:** Only verified real customer destinations (`Menu`, `Find a Café`, `Contact`) are exposed. No fake ordering or reservation buttons exist; future verified actions can be mounted inside `masthead-actions` or the drawer CTA stack cleanly.

---

## 2. Desktop Navbar (`≥ 960px`)

Implemented in [src/components/layout/Header.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/layout/Header.tsx) and [src/styles/navigation.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/navigation.css):

- **3-column grid (`1fr auto 1fr`):** Brand mark left | dead-centered primary navigation (`Home`, `Our Story`, `Menu`, `Gallery`, `Contact`) | right-anchored **Find a Café ↗** conversion pill.
- **Hover & active micro-interactions:**
  - Animated ink underline (`::after` `scaleX(0) → scaleX(1)`, origin swap right→left, pure GPU `transform`).
  - Subtle `1px` upward text nudge on fine-pointer hover.
  - Active page receives `aria-current="page"` (automatic via React Router `NavLink`), bold weight, and persistent underline in AA-safe Latte Text (`#7E4F33`, `5.50:1`).
  - `Find a Café ↗` CTA transitions to soft espresso on hover, caramel highlight when active on `/locate-us/`, and diagonal arrow nudge (`translate(.16em, -.16em)`).

---

## 3. Dynamic Sticky Header

- **Constant outer height (`var(--header)`):** `76px` desktop / `64px` mobile (`≤720px`) — prevents layout jumps and keeps GSAP `ScrollTrigger` measurements exact.
- **Pseudo-element surface transition (`.masthead::before`):**
  - At top of **homepage (`/`):** transparent seamlessly over the `#F4E4CA` cream hero (no border, no shadow).
  - After scrolling `> 24px` (rAF-throttled passive listener): transitions smoothly to `97%` brand cream with subtle bottom hairline and soft shadow (`0 4px 20px ...`).
  - On **internal pages:** solid brand cream with crisp hairline immediately, adding elevation on scroll.

---

## 4. Mobile & Tablet Editorial Drawer (`< 960px`)

Implemented in [src/components/layout/MobileNavDrawer.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/layout/MobileNavDrawer.tsx):

- **Mobile header bar (`< 960px`):** Brand logo left | compact `Find a Café` pill (arrow hidden at `≤359px` for spacious `320px` fit) | animated two-bar hamburger toggle (`44×44px`, bars morph to `×` via GPU `transform`).
- **Native `<dialog>` full-screen drawer (`showModal()`):**
  - **Built-in focus trap:** keyboard focus stays strictly inside modal navigation.
  - **Initial focus:** moves directly to the `Close navigation menu` button (`44×44px`).
  - **Focus return:** restores cleanly to the hamburger trigger on close (skipped safely if resized to desktop where trigger is hidden).
  - **Scroll locking:** sets `document.documentElement.style.overflow = 'hidden'` while open and restores previous value on close, route change, unmount, or resize to `≥ 960px`.
  - **History & route safety:** closes automatically on any `location.key` change (link tap, browser Back, or browser Forward).
  - **Keyboard:** `Escape` triggers `onCancel` → closes cleanly.
  - **Visual composition:** Cream paper grain surface, subtle `CoffeeRingMark` watermark, staggered `Instrument Serif` links (`01 Home`–`05 Contact`, italic active state), `Divider variant="bean"`, prominent **Find a Café ↗** + **Explore Menu** CTAs, `BotanicalSprig` + `Chhattisgarh, India`, and `Instagram ↗`.

---

## 5. Accessibility & Reduced Motion Checklist

- Semantic `<header>`, `<nav aria-label="Main navigation">`, `<nav aria-label="Mobile navigation">`, `<dialog aria-label="Site navigation">`, `<main id="main" tabIndex={-1}>`.
- `aria-current="page"` on active links; `aria-expanded`, `aria-controls`, `aria-haspopup="dialog"` on hamburger toggle.
- `Skip to content` is the first focusable DOM element inside `SiteLayout` (hidden via `clip-path`, drops cleanly below header hairline on focus).
- All interactive elements meet `44×44px` minimum touch target size.
- All animations/transitions collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

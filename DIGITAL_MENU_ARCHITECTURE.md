# Sukoon The Cafe — Digital Menu Architecture (Phase 07)

## 1. Strategic Architecture

`/menu/` is now a **fast, QR-ready, lazy-loaded interactive digital menu** containing **100% of the official 10-page printed menu (`131` verified items across `27` categories)** — turning the `8.0 MB` PDF from a primary barrier into a preserved secondary download/preview option.

- **Lazy Route Chunk:** `MenuPage-BoRVD-yI.js` (`34,213 B` raw / **`10,142 B` gzip**) loads **only** when visiting `/menu/` — adding **0 B** to `/` homepage critical JS.
- **Zero External Dependencies Added:** Uses React 19 `useMemo`, `IntersectionObserver`, native `<dialog>`, CSS Grid/Flexbox, and URL `useSearchParams` (preserving clean cross-platform hygiene despite `ISS-001`).
- **Table QR-Ready UX:** Direct URL (`/menu/`), zero account gate, zero popups, shareable filter params (`?q=`, `?group=`, `?starred=1`), compact single-row sticky category rail (`~54px` tall under the sticky header!), instant client-side filtering.

---

## 2. Module Map

| File | Responsibility |
| --- | --- |
| [digitalMenu.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/data/digitalMenu.ts) | Single source of truth: `MENU_GROUPS`, `OUTLET_MENU_OPTIONS`, `MENU_CATEGORIES` (**27**), `DIGITAL_MENU_ITEMS` (**131**), `formatINR()`, `formatItemPrice()`, `getCategoryById()`. Supports `variants`, `addOns`, `starred`, `ownerFlag`, and optional `outletKeys` for future branch-specific menus. |
| [MenuHero.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/menu/MenuHero.tsx) | Compact editorial hero (`"Made with care. Served with Sukoon."`), 3-card Phase 06 food/coffee triptych, `Browse Menu ↓`, `View Full PDF (8 MB) ↗`, and transparent PDF/tax disclaimer. |
| [MenuToolbar.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/menu/MenuToolbar.tsx) | Exports in-flow `MenuToolbar` (search, price band, sort order, outlet selector, group chips, `★ Starred` toggle, live result count, `Reset`) + sticky single-row `MenuCategoryRail` (`Search` jump link + active-synced scrollable category pills + fade mask). |
| [MenuProductCard.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/menu/MenuProductCard.tsx) | Accessible editorial product button card (`Instrument Serif` title, `tabular-nums` INR price, subtle PDF `★`, size variant hint, `Details ↗`). |
| [MenuItemModal.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/menu/MenuItemModal.tsx) | Native `<dialog>` modal (desktop centered / mobile bottom sheet) with `Escape` & backdrop close, body scroll lock, focus return, representative category visual with honest disclosure, size variants, category add-ons, `Find a Café ↗`, and `Full Menu PDF ↗`. Zero fake cart/checkout! |
| [MenuPage.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/pages/MenuPage.tsx) | Orchestrates URL sync, `useMemo` filtering/sorting, scroll-position guard (`ensureResultsVisible`), `IntersectionObserver` + `750ms` manual-jump lock for active category rail, conditional secondary PDF viewer (`0` PDF fetches pre-expand), and modal state. |
| [menu.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/menu.css) | Token-driven styles (`0` hardcoded colors), native WebKit clear-icon suppression, custom chevron selects, flex-wrap add-on micro-chips, responsive `3`→`2`→`1` grid, compact mobile side thumbnails, reduced-motion overrides. |

---

## 3. Scalability & Future Ordering Readiness

- **Outlet-specific pricing/availability:** `DigitalMenuItem.outletKeys` and `OUTLET_MENU_OPTIONS` (`common`, `kanker`, `raipur`, `bhilai`, `jagdalpur`) are already wired; currently all outlets share the single verified PDF menu with an honest notice banner when a city is selected.
- **Future ordering (Swiggy/Zomato/direct):** `MenuItemModal` keeps conversion honest (`Find a Café`, `Full Menu PDF`). Adding verified external order links later requires only an optional field on `DigitalMenuItem` or `Outlet`.
- **Backend compatibility:** Preserves `MenuPage` prop signature (`{ items: MenuItem[] }`) so Express/MongoDB CMS integration can map live records seamlessly in the future.

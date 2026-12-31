# Mobile Functional Test Report — Phase 14

Tested at `390×844` (plus `280px–430px` sweep and `844×390` landscape) in Chromium and WebKit.

| Flow | Result | Notes |
| :--- | :--- | :--- |
| Mobile header (`64px`), logo, `Find a Café`, hamburger | **PASS** | Zero clipping or overlap even at `280×653` and `320×568`. |
| Full-screen editorial mobile drawer (`#mobile-navigation-drawer`) | **PASS** | Verified in Chromium & WebKit (`drawer-390.png`): opens cleanly, Escape closes, focus returns, `Instagram ↗` & `Chhattisgarh, India` visible inside safe area. |
| Mobile hero (`/` at `320px`, `390px`, `844×390`) | **PASS** | Arched ceramic latte cup framed cleanly below copy; both `Explore Menu` and `Find a Café` visible above the fold at `320px` and `390px`. |
| Digital Menu (`/menu/` at `390×844`) | **PASS** | Starts at `scrollY = 0` (`menu-390.png` fixed), `16px` selects (no iOS zoom), `latte` search yields `26` cards, horizontal category rail scrolls independently without moving page vertically. |
| Menu bottom-sheet modal (`Espresso`) | **PASS** | Verified in `menu-modal-390.png`: rounded top sheet, `₹80 / ₹100`, `30 ml` / `60 ml`, syrup add-ons, honest disclosure, Escape closes. |
| Gallery (`/gallery/` at `390×844`) | **PASS** | Immediate image visibility (`gallery-390.png` fixed), scrollable filter bar, fullscreen lightbox opens cleanly. |
| Outlet locator & branch page (`/locate-us/`, `/locate-us/raipur/`) | **PASS** | Search, city chips, explicit geolocation disclosure, Google Maps link (`Read reviews on Google Maps ↗`), zero overflow. |
| Contact & private feedback (`/contact/`, `/contact/?mode=feedback`) | **PASS** | Inline validation (`3` errors on empty submit), `1–5` rating scale (`contact-feedback-390.png`), honest `"Your message was not sent"` `503` banner, zero fake success. |
| Luxury espresso footer (`footer-390.png`) | **PASS** | Single-column nav, `44px` touch targets, `Sukoon` / `सुकून` wordmark, copyright, policy disclosure, `Back to top` button, zero overflow. |

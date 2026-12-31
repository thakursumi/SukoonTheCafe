# Cross-Browser Test Report — Phase 14

| Engine / Browser | Environment | Status | Evidence |
| :--- | :--- | :--- | :--- |
| **Chromium** (`chromium-1255`) | Headless macOS ARM64 (`playwright-core 1.66.1`) | **PASS** | `200/200` matrix checks; drawer open/Escape close; menu search (`26` latte matches) + modal; gallery filter + lightbox + ArrowRight/Escape; contact validation (`3` errors), feedback tab, honest `503` banner (`"Your message was not sent"`); branch Google Reviews link; `13` footer links; `0` console/page errors; `640px` reflow `0` overflow; `prefers-reduced-motion: reduce` verified (`h1Opacity: "1"`, `steamAnim: "none"`). |
| **WebKit** (`webkit-2388`, Safari engine) | Headless macOS ARM64 (`playwright-core 1.66.1`) | **PASS** | `homeOverflow: 0`, drawer open/Escape close, menu search (`26` latte matches), **`selectFontSizePx: 16`**, gallery first image **`opacity: "1"`**, contact validation (`3` errors). |
| **Firefox** (`firefox-1572`) | Headless macOS ARM64 (`playwright-core 1.66.1`) | **UNVERIFIED (tooling mismatch)** | Cached `firefox-1572` returned `Execution context was destroyed, most likely because of a navigation` during initial `page.evaluate` due to Playwright Juggler protocol version mismatch against `playwright-core 1.66.1`. Not confirmed as an app bug. |
| **Microsoft Edge** | Not installed locally | **UNTESTED** | Shares Chromium Blink engine; physical verification recommended before launch. |
| **Android Chrome / iOS Safari / Samsung Internet** | Physical devices unavailable | **UNTESTED** | Emulated widths + WebKit engine passed; physical touch/address-bar/keyboard checks recommended pre-launch. |

# Device & Viewport Verification Matrix — Phase 14

**Method:** Automated headless **Chromium (`chromium-1255`)** emulation across **8 routes** × **25 viewports** = **`200` total checks**.  
**Routes tested:** `/`, `/about/`, `/menu/`, `/gallery/`, `/locate-us/`, `/locate-us/raipur/`, `/contact/`, `/not-found-404/`.

> **Honesty note:** Results below are browser-engine emulations, **not** physical hardware device tests.

| Category | Viewport (W×H) | Routes Passed | Max Overflow (`px`) | Header Overlap | Input `<16px` Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Small Mobile | `280×653` | 8 / 8 | `0` | None | None |
| Small Mobile | `320×568` | 8 / 8 | `0` | None | None |
| Small Mobile | `360×640` | 8 / 8 | `0` | None | None (fixed) |
| Small Mobile | `375×667` | 8 / 8 | `0` | None | None (fixed) |
| Standard Mobile | `390×844` | 8 / 8 | `0` | None | None (fixed) |
| Standard Mobile | `393×852` | 8 / 8 | `0` | None | None (fixed) |
| Standard Mobile | `412×915` | 8 / 8 | `0` | None | None (fixed) |
| Standard Mobile | `414×896` | 8 / 8 | `0` | None | None (fixed) |
| Standard Mobile | `430×932` | 8 / 8 | `0` | None | None (fixed) |
| Large Mobile / Foldable | `480×800` | 8 / 8 | `0` | None | N/A |
| Large Mobile / Foldable | `540×960` | 8 / 8 | `0` | None | N/A |
| Tablet | `600×960` | 8 / 8 | `0` | None | N/A |
| Tablet | `768×1024` | 8 / 8 | `0` | None | N/A |
| Tablet | `820×1180` | 8 / 8 | `0` | None | N/A |
| Tablet | `834×1194` | 8 / 8 | `0` | None | N/A |
| Tablet Landscape | `1024×768` | 8 / 8 | `0` | None | N/A |
| Mobile Landscape | `844×390` | 8 / 8 | `0` | None | N/A |
| Laptop | `1280×720` | 8 / 8 | `0` | None | N/A |
| Laptop | `1366×768` | 8 / 8 | `0` | None | N/A |
| Laptop | `1440×900` | 8 / 8 | `0` | None | N/A |
| Laptop | `1536×864` | 8 / 8 | `0` | None | N/A |
| Desktop | `1600×900` | 8 / 8 | `0` | None | N/A |
| Desktop | `1920×1080` | 8 / 8 | `0` | None | N/A |
| Desktop (QHD) | `2560×1440` | 8 / 8 | `0` | None | N/A |
| Ultrawide | `3440×1440` | 8 / 8 | `0` | None | N/A |

**Totals:** `200 / 200` checks passed · `0` overflows · `0` overlaps · `0` console errors · `0` page errors · `0` broken eager images.

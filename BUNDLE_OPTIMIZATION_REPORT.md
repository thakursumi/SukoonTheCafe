# Bundle Optimization Report — Phase 15

**Build tool:** Vite `v7.3.8` (`105` modules, `tsc --noEmit` exit `0`, `2.83s`).

## 1. Exact Production Chunk Breakdown (`dist/`)

| Asset | Raw Size | Gzip Size | Loading Strategy |
| :--- | :---: | :---: | :--- |
| `index.html` | `4.25 kB` | `1.19 kB` | Entry document |
| `react-CrowJ5J7.js` | `221.70 kB` | `68.96 kB` | Vendor split (`immutable`) |
| `router-DZnPkouk.js` | `39.39 kB` | `14.24 kB` | Router split (`immutable`) |
| `index-BD5vC8tY.js` | `78.70 kB` | `21.48 kB` | App shell + Hero + Home + Footer |
| `index-f71zs5T7.css` | `135.92 kB` | `23.25 kB` | Global token-driven stylesheet |
| `MenuPage-BmaP1WkA.js` | `34.35 kB` | `10.24 kB` | Lazy route (131-item menu + modal) |
| `ContactPage-BMyuZ0mW.js` | `27.57 kB` | `8.74 kB` | Lazy route (dual-mode enquiry/feedback) |
| `AboutPage-3ZedSMZJ.js` | `20.06 kB` | `5.38 kB` | Lazy route |
| `GalleryPage-B_N2hB-o.js` | `17.30 kB` | `4.99 kB` | Lazy route |
| `GalleryPage-DENKYTtY.css` | `10.72 kB` | `2.65 kB` | Lazy route CSS |
| `LocateUsPage-Drz-RJ8L.js` | `9.21 kB` | `3.35 kB` | Lazy route |
| `OutletDetailPage-Bl_Oa5F_.js` | `5.97 kB` | `2.11 kB` | Lazy route |
| `NotFoundPage-7CpEUwWn.js` | `1.21 kB` | `0.64 kB` | Lazy route (branded 404) |
| `TrackOrderPage-D3fd5JZk.js` | `0.78 kB` | `0.43 kB` | Lazy route (`noindex`) |

- **Initial `/` JS transfer:** **`104.68 kB` gz** (`react` + `router` + `index`).
- **Total JS (all 11 chunks combined):** `456,233 B` raw / **`140,555 B` gz**.
- **Total CSS (all 2 chunks combined):** `146,585 B` raw / **`25,885 B` gz**.
- **Excluded heavy packages (`BAD_DIST_LIBS: NONE`):** `three`, `gsap`, and `zod` are **completely absent** from `dist/assets/`. Zero Lenis, zero third-party social SDKs, zero email SDKs shipped to the browser.

## 2. Optional Future Optimization

- Moving route-specific CSS (`menu.css`, `story.css`, `outlets.css`, `contact.css`) into lazy page imports (matching `gallery.css`) could trim ~`6–8 kB` gz off initial `index.css` if needed in a future refactor.

# Sukoon The Cafe — Asset Optimization Report (Phase 06)

All measurements come directly from `sharp 0.35.6` output and `wc -c` on 2026-12-30.

---

## 1. Master-to-Delivery Compression Results

| Asset | Master Source | Optimized `760w` AVIF (`4:5`) | Optimized `480w` AVIF (`4:5`) | `760w` WebP Fallback | Reduction vs Master |
| --- | --- | --- | --- | --- | --- |
| `food/margherita-pizza` | `808.3 KB` JPEG | **`70.7 KB`** (`72,391 B`) | **`41.4 KB`** (`42,406 B`) | `90.6 KB` (`92,750 B`) | **−91.3%** (`760w` AVIF) |
| `food/creamy-pasta` | `654.1 KB` JPEG | **`60.5 KB`** (`61,910 B`) | **`26.1 KB`** (`26,677 B`) | `74.0 KB` (`75,810 B`) | **−90.8%** (`760w` AVIF) |
| `desserts/belgian-waffle` | `731.8 KB` JPEG | **`65.6 KB`** (`67,172 B`) | **`35.6 KB`** (`36,456 B`) | `79.3 KB` (`81,178 B`) | **−91.0%** (`760w` AVIF) |
| `desserts/brownie-sundae` | `641.8 KB` JPEG | **`62.4 KB`** (`63,883 B`) | **`28.5 KB`** (`29,154 B`) | `75.0 KB` (`76,752 B`) | **−90.3%** (`760w` AVIF) |
| `coffee/roasted-beans` | `997.8 KB` JPEG | **`79.6 KB`** (`81,505 B`) | **`34.4 KB`** (`35,253 B`) | `151.6 KB` (`155,226 B`) | **−92.0%** (`760w` AVIF) |
| `og-sukoon.jpg` (`1200×630`) | `629.0 KB` JPEG | — | — | `87.7 KB` JPEG (`mozjpeg q84`) | **−86.1%** |

*Texture-tuning pass saved an extra **42.6%** on `roasted-beans-760.avif` (`138.6 → 79.6 KB`), **23.6%** on `margherita-pizza-760.avif` (`92.5 → 70.7 KB`), and **14.6%** on `belgian-waffle-760.avif` (`76.8 → 65.6 KB`), keeping every single product & craft AVIF **under 80 KB**!*

---

## 2. Authentic Café Photo AVIF Upgrades

| Photo | Original WebP (Preserved) | Gentle Color-Balanced AVIF Sibling | Saving |
| --- | --- | --- | --- |
| `coffee-wall` (`768×1024`) | `25,348 B` | **`21,373 B`** | **−15.7%** |
| `storefront` (`666×1024`) | `44,686 B` | **`38,807 B`** | **−13.2%** |
| `window-seating` (`748×1024`) | `46,714 B` | **`44,509 B`** | **−4.7%** |
| `counter` (`749×1024`) | `25,662 B` | **`26,375 B`** | +`2.8%` (brighter clean shadow detail) |

---

## 3. Application Bundle Check (`dist/`)

- **Initial critical JS on `/`:** `index-QuXy9706.js` (`64,613 B` raw / `17,588 B` gz) + `react` (`221,699 B` / `68,908 B` gz) + `router` (`39,306 B` / `14,247 B` gz) = **`325,618 B` raw / `100,743 B` gzip** (**−66.8% raw / −64.8% gzip** vs original `981,084 B` / `286,207 B` live baseline).
- **Core CSS:** `index-Bi75G4DM.css` (`84,354 B` raw / `15,840 B` gzip).
- **Lazy `/menu/` chunk:** `MenuPage-0iEgoCEM.js` (`4,090 B` raw / `1,617 B` gz).
- **Lazy `/gallery/` chunk:** `GalleryPage-DqzVgxKe.js` (`2,338 B` raw / `1,045 B` gz) + CSS `952 B` gz.
- **Forbidden libs:** zero `three`, zero `gsap`, zero `zod` in `dist/assets/`.

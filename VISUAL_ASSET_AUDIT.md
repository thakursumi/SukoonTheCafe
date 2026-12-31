# Sukoon The Cafe — Complete Website Visual Asset Audit (Phase 06)

**Audit Date:** 2026-12-30  
**Scope:** Every file in `public/media/` plus every `<img>`, `<picture>`, `background-image`, `og:image`, `twitter:image`, `icon`, and JSON-LD image reference across `src/`, `index.html`, `public/404.html`, `shared/`, and `server/`.

---

## 1. Summary Totals

- **Pre-Phase-06 files in `public/media/`:** 27 files (including `full-menu.pdf` 8.0 MB)
- **Phase 06 files added:** 25 optimized files (`16` food/dessert/bean AVIF+WebP + `4` color-balanced authentic gallery AVIF siblings + `1` `og-sukoon.jpg` `1200×630` social share card)
- **Final `public/media/` total:** **52 files** (all actively referenced except `gallery-cafe-sketch.jpg`, preserved as source master for `story-sketch-*`)
- **Zero broken paths, zero external hotlinks, zero unused duplicate production assets.**

---

## 2. Complete Asset Usage & Quality Register

| Asset Path | Category | Resolution | Format | Bytes | Usage Location(s) | Authenticity | Phase 06 Action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/media/emblem.webp` | Brand logo | `180×180` | WebP | `5,642 B` | `Emblem.tsx`, `index.html` icon/apple-touch-icon/JSON-LD, `public/404.html` | **Authentic brand mark** | Preserved untouched; SVG vector master requested from owner |
| `/media/grain.svg` | Texture | `220×220` tile | SVG | `358 B` | `.paper`, `.surface-paper`, `navigation.css`, `graphics.css`, `404.html` | Original procedural SVG | Preserved untouched |
| `/media/gallery-counter.svg` | Illustration | `1200×640` | SVG | `2,715 B` | `src/gallery.css` (`/gallery/` room bg) | Original vector art | Preserved untouched |
| `/media/full-menu.pdf` | Document | 10 pages | PDF | `8,371,662 B` | `MENU_PDF_URL` (`/menu/` & `MenuDiscovery`) | **Authentic business PDF** | Preserved; compression (`<1.5 MB`) queued for Phase 07 |
| `/media/window-seating.webp` + `.avif` | Authentic interior | `748×1024` | WebP / AVIF | `46,714 B` / `44,509 B` | `BrandIntro`, `FindYourSukoon`, `GalleryPreviewSection`, `CommunitySection`, `GalleryPage` + lightbox | **Authentic Sukoon photo** | Added gentle non-misleading AVIF sibling (`brightness +9%`, cool cast removed); original WebP preserved |
| `/media/counter.webp` + `.avif` | Authentic interior | `749×1024` | WebP / AVIF | `25,662 B` / `26,375 B` | `CraftStory` Step `02`, `GalleryPreviewSection`, `CommunitySection`, `GalleryPage` + lightbox | **Authentic Sukoon photo** | Added gentle non-misleading AVIF sibling (`brightness +11%`, cool cast removed); original WebP preserved |
| `/media/coffee-wall.webp` + `.avif` | Authentic interior | `768×1024` | WebP / AVIF | `25,348 B` / `21,373 B` | `GalleryPreviewSection`, `CommunitySection`, `GalleryPage` + lightbox | **Authentic Sukoon photo** | Added gentle non-misleading AVIF sibling (`brightness +3%`); original WebP preserved |
| `/media/storefront.webp` + `.avif` | Authentic exterior | `666×1024` | WebP / AVIF | `44,686 B` / `38,807 B` | `FindYourSukoon` Tile `05`, `GalleryPreviewSection`, `CommunitySection`, `GalleryPage` + lightbox | **Authentic Sukoon photo** | Added gentle non-misleading AVIF sibling (`brightness +6%`); original WebP preserved |
| `/media/gallery-cafe-sketch.jpg` | Master illustration | `1536×1024` | JPEG | `399,214 B` | Source archive only (served via `story-sketch-*`) | Original editorial artwork | Retained as archive; consider moving out of `public/` post-launch |
| `/media/story-sketch-{640,960}.{avif,webp}` | Story illustration | `640×427` / `960×640` | AVIF / WebP | `29.6 KB`–`98.2 KB` | `StoryPreview.tsx` | Optimized editorial illustration | Active; captioned `"Editorial illustration"` |
| `/media/hero-cup-{640,960,1344}.{avif,webp}` | Hero landscape | `640×360`–`1344×756` | AVIF / WebP | `19.6 KB`–`98.5 KB` | `Hero.tsx` (desktop) | AI studio beverage visual | Active (`Phase 04`) |
| `/media/hero-cup-mobile-{540,756}.{avif,webp}` | Hero mobile & product | `540×540` / `756×756` | AVIF / WebP | `25.4 KB`–`58.2 KB` | `Hero.tsx` (`≤959px`), `SignatureShowcase`, `FindYourSukoon`, `CraftStory` Step `04`, `MenuPage` | AI studio beverage visual | Active |
| `/media/iced-latte-{480,760}.{avif,webp}` | Cold beverage | `480×600` / `760×950` | AVIF / WebP | `22.9 KB`–`58.8 KB` | `SignatureShowcase`, `FindYourSukoon`, `CraftStory` Step `03`, `MenuDiscovery` Tab `01` | AI studio beverage visual | Active (`Phase 05`) |
| `/media/coffee/roasted-beans-{480,760}.{avif,webp}` | Coffee craft | `480×600` / `760×950` | AVIF / WebP | `35.3 KB`–`155.2 KB` | `CraftStory` Step `01` (`roasted-beans-760.avif`) | AI studio visual | **NEW in Phase 06** |
| `/media/food/margherita-pizza-{480,760}.{avif,webp}` | Food | `480×600` / `760×950` | AVIF / WebP | `42.4 KB`–`92.8 KB` | `SignatureShowcase`, `MenuDiscovery` Tab `02`, `MenuPage` | AI representative visual | **NEW in Phase 06** |
| `/media/food/creamy-pasta-{480,760}.{avif,webp}` | Food | `480×600` / `760×950` | AVIF / WebP | `26.7 KB`–`75.8 KB` | `SignatureShowcase` (`Pastas & comfort bowls`), `MenuPage` | AI representative visual | **NEW in Phase 06** |
| `/media/desserts/belgian-waffle-{480,760}.{avif,webp}` | Dessert | `480×600` / `760×950` | AVIF / WebP | `36.5 KB`–`81.2 KB` | `SignatureShowcase`, `MenuPage` | AI representative visual | **NEW in Phase 06** |
| `/media/desserts/brownie-sundae-{480,760}.{avif,webp}` | Dessert | `480×600` / `760×950` | AVIF / WebP | `29.2 KB`–`76.8 KB` | `SignatureShowcase`, `MenuDiscovery` Tab `03` | AI representative visual | **NEW in Phase 06** |
| `/media/og-sukoon.jpg` | Social OG/Twitter | `1200×630` (`1.91:1`) | JPEG (mozjpeg) | `89,811 B` | `index.html` (`og:image`, `twitter:image`, JSON-LD), `SeoHead.tsx`, `routeMeta.ts` | AI studio beverage visual | **NEW in Phase 06** (replaces portrait WebP OG tag!) |

---

## 3. Page-by-Page Asset Coverage

| Route | Assets Rendered | Loading & Fallback |
| --- | --- | --- |
| `/` | Hero latte cup, arched `window-seating.avif`, 6/7 Signature photo cards (`Hot chocolate` pending plate), 5-tile mosaic, 4-step Craft Story (`roasted-beans`, `counter`, `iced-latte`, `hero-cup`), 3 Menu Discovery photo arches, 4 Polaroid real photos, `story-sketch`, 4 reordered Community real photos | Hero `fetchPriority="high"` sync; below-fold `loading="lazy"` + `Photo.tsx` `onError` fallback + `Cup` SVG fallback |
| `/menu/` | 4-card visual strip (`Specialty coffee`, `Pizza`, `Pastas`, `Waffles & desserts`) + disclaimer + conditional `full-menu.pdf` iframe | `loading="eager"` on strip; `0` PDF requests pre-expand |
| `/gallery/` | 4 color-balanced authentic AVIFs over `gallery-counter.svg` + AVIF lightbox | `loading="eager"`, focus-restored `<dialog>` |
| `/about/` | `PourStory` SVG moka-pot & `Cup` animation | Pure SVG, instant load |
| `/locate-us/` | On-demand Google Maps embeds (`CityPicker`), `emblem.webp` | Zero image bloat |
| `/contact/` & `/track-order/` | `emblem.webp`, `grain.svg` | Lightweight utility views |
| `404.html` | `emblem.webp`, `grain.svg` | Branded standalone static page |

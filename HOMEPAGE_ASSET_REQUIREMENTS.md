# Sukoon The Cafe — Homepage Asset Requirements (Phase 05 → Phase 06 HD Overhaul)

## 1. Assets Added / Optimized in Phase 05 (`public/media/`)

| File | Dimensions | Format | Size | Source & Attribution |
| --- | --- | --- | --- | --- |
| `iced-latte-760.avif` | `760×950` (`4:5`) | AVIF (q62) | **48.4 KB** | Generated via `gemini-nano-banana-3` (`sig_iced_coffee_1798639838552.jpg`), color-graded to match `#F4E4CA` hero |
| `iced-latte-760.webp` | `760×950` (`4:5`) | WebP (q82) | **57.5 KB** | WebP fallback for `iced-latte-760` |
| `iced-latte-480.avif` | `480×600` (`4:5`) | AVIF (q62) | **22.4 KB** | Small/mobile variant for carousel & mosaic |
| `iced-latte-480.webp` | `480×600` (`4:5`) | WebP (q82) | **26.1 KB** | WebP fallback for `iced-latte-480` |
| `story-sketch-960.avif` | `960×640` (`3:2`) | AVIF (q58) | **67.2 KB** | Optimized from existing `public/media/gallery-cafe-sketch.jpg` (`399 KB` JPEG, resolves `ISS-020` unused asset!) |
| `story-sketch-960.webp` | `960×640` (`3:2`) | WebP (q80) | **95.9 KB** | WebP fallback for `story-sketch-960` |
| `story-sketch-640.avif` | `640×427` (`3:2`) | AVIF (q56) | **28.9 KB** | Small mobile variant |
| `story-sketch-640.webp` | `640×427` (`3:2`) | WebP (q78) | **40.4 KB** | WebP fallback for `story-sketch-640` |

*During Phase 05, 4 additional `image-generator` prompts (`sig-hot-chocolate`, `sig-pizza`, `sig-waffle`, `craft-pour`) returned `HTTP 503 UNAVAILABLE` (`gemini-nano-banana-3` capacity). Rather than using generic stock imagery or repeating fake photos, those slots use honest art-directed SVG editorial plates (`"STUDIO PHOTO PENDING"`).*

---

## 2. Priority Asset Replacement & Generation Queue for Phase 06

### A. Food & Beverage Studio Photography (`4:5` portrait, `1000×1250` master → AVIF/WebP `≤80 KB`)
| Slot | Current State | Phase 06 Need |
| --- | --- | --- |
| Signature: **Hot chocolate** | Espresso `EditorialPlate` (`SteamWisp`) | Matte cream stoneware mug of glossy hot chocolate, faint steam, cocoa dusting |
| Signature: **Pizza** | Terracotta/sand `EditorialPlate` | Thin-crust wood-fired Margherita pizza on pale wood board, basil, sunlit plaster |
| Signature: **Waffles** | Caramel `EditorialPlate` | Crisp golden Belgian waffle, delicate warm chocolate drizzle, speckled ceramic plate |
| Signature: **Pastas & comfort bowls** | Olive-tinted `EditorialPlate` | Creamy pasta swirled in matte stoneware bowl, warm afternoon side-light |
| Signature: **Desserts** | Cream `EditorialPlate` (cake-slice SVG) | Warm brownie or tiramisu scoop in ceramic dish, espresso shadows |
| Craft Step `03`: **Espresso extraction** | Uses `iced-latte-760` | Dedicated 85mm macro of espresso extracting from portafilter into stoneware cup |
| Craft Step `01`: **Whole roasted beans** | Zoomed crop of `hero-cup-1344` | Dedicated overhead macro of roasted coffee beans on warm linen/plaster |
| Menu Discovery: `From the Kitchen` & `Something Sweet` | Editorial SVG cards | Dedicated hero food spread stills (`4:5` arched crop) |

### B. Owner-Supplied Authentic Outlet & Interior Photography (`≥1600px` wide; NEVER AI-generate outlets!)
| Asset | Current Gap | Owner Action Required |
| --- | --- | --- |
| Outlet photos (Kanker, Raipur, Bhilai, Jagdalpur) | 0 city-attributed photos (`window-seating`, `counter`, `coffee-wall`, `storefront` lack city tags) | Supply 2–3 horizontal (`4:3`) + 2 portrait (`4:5`) real photos per city |
| Existing 4 real interiors (`counter`, `window-seating`, `coffee-wall`, `storefront`) | `≤768px` wide WebP only | Supply high-res camera originals for sharper retina rendering & eliminate photo reuse between `Inside Sukoon` and `Community` |
| Menu PDF (`full-menu.pdf`) | **8.0 MB** uncompressed; lists items differing slightly from `shared/seed.ts` (`Pesto pasta`, `Soups`, `Mocktails` discrepancy from `ISS-021`) | Confirm active menu items + verified INR prices per city & supply compressed `<1.5 MB` PDF (Phase 07) |
| Customer reviews | **0** verified testimonials | Supply genuine authorized Google/guest quotes before enabling the Customer Reviews band |

# Sukoon The Cafe — Hero Asset Inventory (Phase 04)

## 1. Original Hero Generation Status

Requests were dispatched to the `image-generator` subagent (`gemini-nano-banana-3`) for fresh photorealistic ceramic coffee-cup photography:

| Asset Brief | Status | Notes |
| --- | --- | --- |
| **Desktop Hero Master (`16:9`)** | **Generated** | Saved to `/Users/sumitthakur/.gemini/antigravity/brain/db3917d9-eca9-4d4e-9892-f8a0970dfdb1/hero_cup_desktop_master_1798638692510.jpg` (`1344×756`, `629 KB` JPEG). Speckled matte cream stoneware latte cup & saucer, rosetta microfoam, golden-hour window sunlight, dappled olive-leaf shadows, natural linen, two roasted coffee beans, delicate curling steam, clean upper-left negative space, zero text/logos/hands/people. |
| **Mobile Companion Master (`4:5`)** | `HTTP 503 UNAVAILABLE` | Server reported no capacity for `gemini-nano-banana-3` (not retried per policy). **Resolved cleanly:** art-directed `756×756` square crop extracted directly from the `1344×756` master (`left: 420, top: 0, width: 756, height: 756`), centering the full cup, handle, saucer, both coffee beans, olive shadow, and steam with exact visual consistency. |
| **Ambient Coffee Pour Detail (`4:5`)** | `HTTP 503 UNAVAILABLE` | Server reported no capacity (not retried). Hero uses volumetric rising steam + golden-hour light drift + crema glow directly on the studio latte photograph instead. |

---

## 2. Color Grading & Encoding Pipeline

Processed from the raw master JPEG using `sharp 0.35.6` (installed in an isolated scratch directory, leaving project dependencies untouched):
- Gentle photographic warmth match toward Sukoon's `#F4E4CA` cream paper & `#382319` espresso palette (`modulate({ brightness: 1.045, saturation: 1.07 })` + subtle warm `recomb` matrix: `[1.035, 0.012, 0] / [0.004, 1.012, 0] / [0, 0, 0.945]`).
- Measured graded left copy-zone plaster tone: `#e7d5b6` (harmonizes naturally beneath the `#f4e4ca` directional scrim with zero orange cast or highlight clipping).
- Resampled with `lanczos3`; encoded AVIF (`effort: 6`, `quality: 60–62`) + WebP (`effort: 6`, `quality: 81–83`).

---

## 3. Shipped Hero Assets (`public/media/`)

| File | Dimensions | Format | Bytes | KB | Role |
| --- | --- | --- | --- | --- | --- |
| `hero-cup-1344.avif` | `1344×756` | AVIF (q62) | `78,551 B` | **76.7 KB** | Desktop primary (`srcset 1344w`) |
| `hero-cup-1344.webp` | `1344×756` | WebP (q83) | `98,478 B` | **96.2 KB** | Desktop WebP & `<img>` fallback |
| `hero-cup-960.avif` | `960×540` | AVIF (q62) | `42,605 B` | **41.6 KB** | Compact laptop / 1× (`srcset 960w`) |
| `hero-cup-960.webp` | `960×540` | WebP (q83) | `52,694 B` | **51.5 KB** | Compact laptop WebP fallback |
| `hero-cup-640.avif` | `640×360` | AVIF (q62) | `19,582 B` | **19.1 KB** | Narrow desktop fallback (`srcset 640w`) |
| `hero-cup-640.webp` | `640×360` | WebP (q83) | `25,008 B` | **24.4 KB** | Narrow desktop WebP fallback |
| `hero-cup-mobile-756.avif` | `756×756` | AVIF (q62) | `46,984 B` | **45.9 KB** | Art-directed mobile/tablet (`≤959px`, `756w`) |
| `hero-cup-mobile-756.webp` | `756×756` | WebP (q83) | `58,212 B` | **56.8 KB** | Mobile/tablet WebP fallback (`756w`) |
| `hero-cup-mobile-540.avif` | `540×540` | AVIF (q60) | `25,396 B` | **24.8 KB** | Small mobile / 1× (`≤959px`, `540w`) |
| `hero-cup-mobile-540.webp` | `540×540` | WebP (q81) | `29,030 B` | **28.3 KB** | Small mobile WebP fallback (`540w`) |

*Note: All 8 superseded sketch hero files (`hero-editorial-*.avif/webp`) were removed from `public/media/` to keep `dist/media/` lean (~958 KB removed). The original source illustration `public/media/gallery-cafe-sketch.jpg` (`399 KB`) and all authentic Sukoon assets (`emblem.webp`, `counter.webp`, `window-seating.webp`, `coffee-wall.webp`, `storefront.webp`, `full-menu.pdf`, `grain.svg`, `gallery-counter.svg`) remain untouched.*

---

## 4. Provenance & Integrity Notes

- **AI-generated beverage still** (`gemini-nano-banana-3`): depicts an unbranded handcrafted coffee cup — **not** claimed to be a photograph of any specific Sukoon outlet.
- **No raw 629 KB master** is checked into `public/media/` so production deployments ship only optimized AVIF/WebP derivatives.
- **Future optional upgrade:** When owner-shot photography or `gemini-nano-banana-3` capacity allows a dedicated `4:5` vertical portrait (`1200×1500`) and subtle looping pour video (`≤800 KB` muted MP4/WebM), swap cleanly without altering layout or component code.

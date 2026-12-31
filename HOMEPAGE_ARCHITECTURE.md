# Sukoon The Cafe — Homepage Architecture (Phase 05)

## 1. Narrative Concept: "Slow Living — The Sukoon Experience"

The homepage flows as one continuous editorial monograph — alternating warm cream paper, sand, and deep roasted espresso bands so every scroll transition carries deliberate rhythm rather than disconnected template cards.

**Complete Section Sequence (`HomePage.tsx`):**

| # | Band | Surface Token | Component | Role & Authentic Content |
| --- | --- | --- | --- | --- |
| 01 | Cinematic Hero *(Phase 04 preserved)* | Sunlit Cream → Curved Espresso Horizon | `Hero` | `"A little pause. / A lot of Sukoon."`, speckled ceramic latte cup, rising CSS steam, dual CTAs |
| 02 | Editorial Brand Introduction (`#story`) | `surface-espresso` | `BrandIntro` | `"Good coffee. Good company. A little Sukoon."`, verified `settings.story`, arched real `window-seating.webp`, `Our Story ↗` |
| 03 | Signature Food & Beverages | `surface-paper` | `SignatureShowcase` | Native CSS Scroll-Snap carousel (`0` extra deps) with 7 verified menu highlights, `CarouselControls`, keyboard nav, honest `"Studio photo pending"` plates where HD food photography is queued for Phase 06 |
| 04 | Find Your Sukoon Experience | `surface-warm` | `FindYourSukoon` | Asymmetrical 5-tile editorial mosaic replacing legacy static icons; Tile `03` roasted-espresso editorial card + real `window-seating`, real evening `storefront`, ceramic latte & iced latte stills |
| 05 | Coffee Craftsmanship Storytelling | `surface-espresso` | `CraftStory` | 4-step interactive slow-coffee ritual (`01 Coffee beans` → `04 Milk & ceramic finish`) with step-synced vertical caramel progress rail & arched photo crossfade; zero unverified origin/roast claims |
| 06 | Interactive Menu Discovery | `surface-paper` | `MenuDiscovery` | Interactive 3-category tabbed spread (`Coffee & Beverages`, `From the Kitchen`, `Something Sweet`) with live summary, verified tag badges, arched visual preview, `Explore Full Menu ↗`, and `Full menu PDF (8 MB) ↗` |
| 07 | Inside Sukoon Gallery Preview | `surface-sand` | `GalleryPreviewSection` | 4-card polaroid-inspired mosaic displaying all 4 authentic Sukoon interior/exterior photos with placeholder frames, `onError` fallback, and `See the gallery ↗` |
| 08 | Our Story Preview | `surface-light` | `StoryPreview` | Optimized watercolor café illustration (`story-sketch-*.avif`, explicitly captioned `"Editorial illustration · Not a photograph of a specific outlet"`) + authentic story excerpt & quote + `Read Our Story ↗` |
| 09 | Multi-Outlet Discovery | `surface-espresso` | `OutletDiscovery` | `align-items: start` 2×2 dark editorial cards for Kanker, Raipur, Bhilai, and Jagdalpur with verified coordinates, honest pending address/hours note, `Directions ↗`, `Google Maps`, inline lazy `Show map +` embed toggle, and `Find a Café ↗` |
| — | *Verified Customer Reviews* | — | *Intentionally omitted* | Omitted per brand integrity rules: zero authorized, verifiable reviews exist yet |
| 10 | Instagram & Community | `surface-paper` | `CommunitySection` | `@sukoonthecafeindia`, `"let coffee connect us."` wall-art quote, reordered 4-photo strip (`coffee-wall → storefront → window-seating → counter`) linking directly to Instagram, zero unreliable 3rd-party embed scripts |
| 11 | Final Conversion CTA | `surface-warm` | `ClosingCta` | `"Your next little moment of Sukoon awaits."`, `Cup` + `SteamWisp` + `BotanicalSprig`, `Explore Menu ↗`, `Find a Café` |
| 12 | Global Footer *(preserved)* | `paper` | `Footer` | Existing navigation, brand wordmark, Instagram link, `"Chhattisgarh, India"` |

---

## 2. Key Technical Decisions

1. **Zero-dependency CSS Scroll-Snap Carousel (over installing `embla-carousel`):**
   - `node_modules/` in this repository is committed from Windows x64 (`ISS-001`); adding npm dependencies would alter the cross-platform lock/node_modules tree.
   - Native `scroll-snap-type: x proximity` with `-webkit-overflow-scrolling: touch`, `scrollbar-width: none`, `maxScrollLeft`-aware `canPrev`/`canNext`/`activeIndex` sync, `ArrowLeft`/`ArrowRight` keyboard support, and centered container edge alignment (`padding-inline: max(var(--gutter), calc((100% - var(--container-default)) / 2 + var(--gutter)))`) delivers silky native swipe physics with `0 B` added dependency weight.
2. **Data Integrity & Zero Fabrication:**
   - Zero invented INR prices (`item.priceInPaise` renders automatically only when `item.priceVerified === true`).
   - Zero fabricated customer reviews, ratings, founding dates, founder names, bean estate origins, Wi-Fi/charging claims, outlet street addresses, phone numbers, or opening hours.
   - AI-generated coffee stills (`hero-cup-*`, `iced-latte-*`) and watercolor artwork (`story-sketch-*`) are never attributed to a specific Sukoon outlet.
3. **Full WebGL Independence:**
   - Homepage loads zero `three`, zero `gsap`, zero `zod` chunks (`CLEAN_DIST_LIBS` verified).

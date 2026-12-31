# Sukoon The Cafe — Our Story Architecture (Phase 08)

**Route:** `/about/` (preserved; `/services/` continues redirecting here via `vercel.json` and `App.tsx`)  
**Lazy Chunk:** `AboutPage-D7MRo4a0.js` (`20,068 B` raw / **`5,420 B` gzip**) — **0 B** added to `/` homepage JS.

---

## 1. Editorial Narrative Flow (`AboutPage.tsx`)

| # | Section Component | Surface | Authentic Content & Purpose |
| --- | --- | --- | --- |
| 01 | `StoryHero` | `surface-paper` | `"More than coffee. / A moment of Sukoon."`, arched real `window-seating.avif`, `Read our story ↓`, `Find a Café` |
| 02 | `SukoonMeaning` (`#meaning-of-sukoon`) | `surface-espresso` | Monumental Hindi **`सुकून`** (`Noto Sans Devanagari`), `su·koon · noun`, `CoffeeRingMark`, meaning of Sukoon |
| 03 | `BrandPhilosophy` | `surface-warm` | 3 alternating editorial spreads (`01 Slowing down`, `02 Everyday hospitality`, `03 Connection`) pairing split original narrative with `story-sketch-960.avif`, `coffee/roasted-beans-760.avif`, and real `coffee-wall.avif` |
| 04 | `CoffeeCraftBand` | `surface-paper` | Preserves signature scroll-linked moka-pot pouring into `Cup` SVG inside exact `11rem × 15.5rem` coordinate box + `hero-cup-mobile-756` & `iced-latte-760` beverage pair |
| 05 | `FoodComfortSpread` | `surface-light` | 4-photo Phase 06 food/dessert campaign strip (`margherita-pizza`, `creamy-pasta`, `belgian-waffle`, `brownie-sundae`), honest disclaimer, `Explore Menu ↗` |
| 06 | `MomentsBand` | `surface-warm` | 4-col top-hairline typographic grid (no boxed corporate cards) covering real everyday moments from the original narrative |
| 07 | `AtmosphereCollage` | `surface-sand` | Staggered collage of all 4 authentic Sukoon interior/exterior photos (`counter.avif`, `window-seating.avif`, `coffee-wall.avif`, `storefront.avif`) + `See the gallery ↗` |
| 08 | `GrowingPresence` | `surface-espresso` | Current presence in `Kanker`, `Raipur`, `Bhilai`, `Jagdalpur` with verified coordinates & `Directions ↗` — **zero fabricated dates/timelines** |
| 09 | `ClosingStatement` | `surface-paper` | `"At Sukoon, it’s never just about coffee."` + single `BotanicalSprig` divider + `Explore Menu ↗` & `Find a Café` |

---

## 2. Files Created & Modified

- **Created:** [StorySections.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/story/StorySections.tsx), [story.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/story.css)
- **Modified:** [AboutPage.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/pages/AboutPage.tsx) (renders full 9-band monograph receiving `outlets`), [App.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/App.tsx) (passes `content.outlets`), [styles.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles.css) (imports `./styles/story.css`)
- **Preserved:** `PourStory.tsx` retained in repo (superseded on `/about/` by the editorial monograph while keeping its iconic moka-pot & cup SVG motif live in `CoffeeCraftBand`); `/about/` SEO metadata verified in `routeMeta.ts`.

# Sukoon The Cafe — Homepage Component Inventory (Phase 05)

## 1. New Homepage Section Components (`src/components/home/`)

| Component | File | Key Props / State | Features |
| --- | --- | --- | --- |
| `BrandIntro` | [BrandIntro.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/BrandIntro.tsx) | `settings`, `fallbackPhoto` | Espresso editorial split, `CoffeeRingMark`, `ArchFrame double`, `Photo`, inverse `TextLink` to `/about/` |
| `SignatureShowcase` | [SignatureShowcase.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/SignatureShowcase.tsx) | `items: MenuItem[]`; state: `activeIndex`, `canPrev`, `canNext` | Native scroll-snap carousel, `CarouselControls`, `ArrowLeft`/`ArrowRight` nav, `EditorialPlate` (cocoa/pizza/waffle/pasta/dessert SVG marks), conditional verified INR price display |
| `FindYourSukoon` | [FindYourSukoon.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/FindYourSukoon.tsx) | static verified `moments` | 5-tile asymmetrical CSS Grid (`12-col` desktop, `2-col` tablet, `1-col` mobile), Tile `03` roasted-espresso editorial card, Tile `05` evening `storefront.webp`, reinforced dark bottom scrims |
| `CraftStory` | [CraftStory.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/CraftStory.tsx) | state: `activeStep` | 4-step slow ritual selector (hover + click + focus), arched image crossfade with zoomed bean close-up for Step `01`, active-step-synced vertical progress rail (`25/50/75/100%`), `scroll-margin-top` safe offset |
| `MenuDiscovery` | [MenuDiscovery.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/MenuDiscovery.tsx) | state: `selected` | Accessible `tablist` (`Coffee & Beverages`, `From the Kitchen`, `Something Sweet`), crossfading `ArchFrame`, `BotanicalSprig` & custom cake-slice `DessertMark`, balanced tag pills, `Explore Full Menu ↗` + `Full menu PDF (8 MB) ↗` |
| `GalleryPreviewSection` | [GalleryPreviewSection.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/GalleryPreviewSection.tsx) | `photos`, `instagram` | 4-card polaroid mosaic on `surface-sand` (high-contrast `#2b1a12` ink), hover straighten, links to `/gallery/`, empty-state Instagram fallback |
| `StoryPreview` | [StoryPreview.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/StoryPreview.tsx) | none | Split editorial narrative with responsive `story-sketch-*.{avif,webp}`, honest illustration caption, pull quote, `Divider variant="sprig"`, `Read Our Story ↗` |
| `OutletDiscovery` | [OutletDiscovery.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/OutletDiscovery.tsx) | `outlets`; state: `openMapKey` | `align-items: start` 2×2 espresso cards, formatted verified lat/lng coordinates, pending NAP disclosure, inline lazy Google Maps iframe toggle (`Show map +` / `Hide map −`), `Directions ↗`, `Google Maps`, `Find a Café ↗` |
| `CommunitySection` | [CommunitySection.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/CommunitySection.tsx) | `instagram`, `photos` | Reordered 4-photo strip (`coffee-wall → storefront → window-seating → counter`), `"let coffee connect us."`, `ExternalButtonLink` to `@sukoonthecafeindia` |
| `ClosingCta` | [ClosingCta.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/home/ClosingCta.tsx) | none | `Cup` + `SteamWisp` + `BotanicalSprig`, `"Your next little moment of Sukoon awaits."`, dual functional CTAs (`Explore Menu`, `Find a Café`) |

## 2. Modified Existing Files

| File | Change Summary |
| --- | --- |
| [HomePage.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/pages/HomePage.tsx) | Replaced legacy stub bands with the cohesive 11-section editorial homepage sequence (preserving `Hero`) |
| [home.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/home.css) | Complete token-driven homepage stylesheet (`0` hardcoded colors, full responsive rules, reduced-motion overrides) |
| [styles.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles.css) | Imports `./styles/home.css`; centers mobile footer nav (`≤720px`) |
| [Photo.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/gallery/Photo.tsx) | Added `onError` graceful `.photo-frame--fallback` caption box (prevents broken/blank image states) |
| [TextLink.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/ui/TextLink.tsx) | Added optional `className` composition on both `TextLink` and `ExternalLink` so `gap` before `↗` is always preserved |

*Preserved without modification: `Hero.tsx`, `hero.css`, `Header.tsx`, `MobileNavDrawer.tsx`, `Footer.tsx`, `SiteLayout.tsx`, `CoffeeBreaks.tsx` (now superseded on homepage; retained cleanly in repo).*

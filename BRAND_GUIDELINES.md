# Sukoon The Cafe — Brand Guidelines (Phase 02)

## 1. Brand Essence

**Concept:** *"Slow Living — The Sukoon Experience"*  
*"Sukoon"* (सुकून) evokes calm, comfort, relief, and unhurried presence. Every visual decision — typography, spacing, surface texture, soundless calm motion — should feel like stepping out of rush-hour traffic into a warm café alcove across Chhattisgarh.

| Trait | Expression in Design | What to Avoid |
| --- | --- | --- |
| **Peaceful** | Generous margins, calm serif pacing, slow editorial eases | Urgent flash banners, loud popups, blinking elements |
| **Warm & Grounded** | Cream paper, roasted espresso, caramel & olive earth tones | Cold blue-grays, sterile white `#FFFFFF`, neon accents |
| **Artisanal** | Tactile grain, arched alcove frames, subtle linework, honest photography | Glossy stock mockups, synthetic plastic gradients |
| **Hospitality-First** | Clear legible menus, effortless outlet discovery, honest info | Cluttered hype copy, invented ratings/claims |
| **Regional Pride** | Authentic Hindi `सुकून.` emblem, Kanker/Raipur/Bhilai/Jagdalpur presence | Generic Western café clichés divorced from local identity |

---

## 2. Logo & Wordmark Preservation

- **Primary Emblem:** `/media/emblem.webp` (`180×180`, circular cream badge with brown latte-art leaf & `सुकून. THE CAFÉ`). Never distort, stretch, recolor aggressively, or replace without owner-supplied vector master art.
- **Wordmark Pairing:** `Instrument Serif` regular (`Sukoon`) paired with tracked uppercase `DM Sans` bold (`THE CAFE`, tracking `0.22em`).
- **Fallback Mark:** When emblem image fails to load, render `सुकून` in `Noto Sans Devanagari` (`500`) inside a circle filled with `--palette-latte-text` (`#7E4F33`) and cream text (`#F4E4CA`) — verified **5.50:1** contrast.
- **Clearspace:** Maintain minimum clearspace equal to half the emblem diameter on all sides.

---

## 3. Color Identity & Usage Proportions

| Role | Token | Hex | Recommended Usage Share |
| --- | --- | --- | --- |
| Primary Surface | `--palette-cream` | `#F4E4CA` | ~55–65% (main backgrounds, editorial calm) |
| Deep Anchor | `--palette-espresso` | `#382319` | ~20–25% (dark storytelling bands, primary CTAs, footer accents, primary text) |
| Warm Accent | `--palette-caramel` | `#D6B07A` | ~10–15% (secondary sections, secondary CTAs, dark-mode highlights) |
| Tactile Accent | `--palette-latte` / `--palette-latte-text` | `#A67350` / `#7E4F33` | ~5% (borders, dividers, eyebrows, ceramics, icon strokes; use `#7E4F33` for text on cream) |
| Optional Botanical Accent | `--palette-olive` / `--palette-olive-text` | `#73785D` / `#4F563D` | ~2–5% (dietary/veg cues, botanical graphics, subtle calm badges; use `#4F563D` for text on cream) |

---

## 4. Typography Direction

### Selection Evaluation
| Pairing Evaluated | Verdict | Rationale |
| --- | --- | --- |
| **`Instrument Serif` + `DM Sans` + `Noto Sans Devanagari`** | **SELECTED** | Condensed editorial luxury tailored to existing live identity; ultra-light (single regular + italic display cut); `DM Sans` supports crisp UI legibility + `tabular-nums` for INR pricing. |
| `Cormorant Garamond` + `Manrope` | Not selected | Beautiful print heritage, but ultra-thin serifs soften poorly at smaller mobile/Windows DPI sizes and demand multiple display weights. |
| `Playfair Display` + `DM Sans` | Not selected | Overused on generic restaurant/café templates; heavier, less calm than `Instrument Serif`. |
| `Bodoni Moda` + `Inter` | Not selected | High-fashion Didone feel reads colder and more distant than warm "Slow Living" hospitality. |

### Pairing Rules
- **Display & Headings (`h1`–`h4`, card titles, pull quotes):** `Instrument Serif` (`400`, regular or italic accent). Never bold-synthesize!
- **UI, Body, Navigation, Buttons, Labels, Prices:** `DM Sans` (`400` body, `500` prices/tabs/chips, `700` buttons/nav/labels). Weight `600` removed from Google Fonts request to trim font payload.
- **Prices:** Always `.t-price` (`tabular-nums`, `white-space: nowrap`) — e.g. `₹180`.
- **Hindi Brand Text:** `Noto Sans Devanagari` (`500`).

---

## 5. Custom Brand Graphics Language

Implemented in [src/components/ui/BrandGraphics.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/ui/BrandGraphics.tsx) and [src/styles/graphics.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/graphics.css):

1. **`ArchFrame`:** Signature arched alcove frame directly echoing Sukoon's real seating arches in `window-seating.webp` — use sparingly (`1–2` hero/feature frames per page).
2. **`CoffeeBeanMark`:** Minimal single-stroke bean emblem for editorial dividers (`Divider variant="bean"`).
3. **`BotanicalSprig`:** Calm olive/coffee leaf flourish (`Divider variant="sprig"`).
4. **`SteamWisp`:** Delicate 3-curve steam linework accent for beverage callouts or warm story beats.
5. **`CoffeeRingMark`:** Low-opacity (`0.14`) ceramic espresso ring watermark positioned subtly behind cream editorial bands.
6. **`Cup` SVG:** Harmonized with `--ceramic-*` CSS variables, serving as both secondary brand flourish and WebGL-unavailable fallback.
7. **Existing Authentic Art:** Preserve `/media/grain.svg` (paper texture), `/media/gallery-counter.svg` (gallery room counter illustration), and confirm owner approval before adopting `/media/gallery-cafe-sketch.jpg`.

---

## 6. Copy & Data Integrity Voice

- Warm, unhurried, understated, never pushy or corporate.
- **Never invent** prices, phone numbers, street addresses, opening hours, customer reviews, awards, or outlet statistics.
- Always mark unconfirmed business details for owner verification in documentation.

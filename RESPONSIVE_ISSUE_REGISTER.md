# Responsive Issue Register — Phase 14

Every confirmed issue uncovered during the automated `8-route × 25-viewport` Playwright sweep (`280px–3440px` + `844×390` landscape) and visual inspection of real PNG screenshots.

| ID | Severity | Route / Viewport | Confirmed Issue | Fix Applied | Post-Fix Verification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `RSP-001` | **P0 Visual** | `/gallery/` (`390px`, `1440px`) | First visible gallery cards showed blank beige frames right after load because `.gal-card__frame img` defaulted to `opacity: 0.01` waiting on `is-loaded` + staggered `motion-rise`. | Set `.gal-card__frame img` default `opacity: 1`; disabled staggered hidden entrance on the first 2 cards (`index < 2`); lowered `useReveal` threshold to `0.02` with `rootMargin: '0px 0px 40px 0px'`. | **Verified FIXED** in Chromium (`galleryOpacity`: `card: "1", img: "1"`), WebKit (`galleryImgOpacity: "1"`), and `gallery-1440.png` / `gallery-390.png`. |
| `RSP-002` | **P1 Mobile UX** | `/menu/` (`360px–430px`) | Three `<select>` controls (`price`, `sort`, `outlet`) rendered at `13.1px` (`0.82rem`), which triggers unwanted auto-zoom on iOS Safari when focused. | Raised mobile `.dm-select` to `font-size: 1rem` (`16px`) in `src/styles/menu.css`. | **Verified FIXED** (`inputZoomRisks: []` across all 200 Chromium checks; WebKit reported `selectFontSizePx: 16`). |
| `RSP-003` | **P1 Mobile UX** | `/menu/` (`390px`) | `MenuCategoryRail` called `activeEl.scrollIntoView(...)` on initial mount, scrolling the entire page vertically down to the sticky rail instead of showing the Menu hero. | Skipped mount-time scroll and replaced `scrollIntoView` with horizontal-only `rail.scrollTo({ left, behavior: getScrollBehavior() })` in `src/components/menu/MenuToolbar.tsx`. | **Verified FIXED** (`menuScrollY: 0` on load; `menu-390.png` starts cleanly at hero heading). |
| `RSP-004` | **P2 Ultrawide Polish** | `/` (`2560px–3440px`) | Subtle cream-warm rectangle behind the feathered hero mask edges on ultrawide displays (`>1792px`). | Changed `.hero__media-shell` `background-color` from `--palette-cream-warm` to `--surface-primary` in `src/styles/hero.css`. | **Verified FIXED** in `home-3440.png`. |
| `RSP-005` | **P3 CSS Hygiene** | `/about/` (`<=540px`) | Stray duplicated `#meaning-of-sukoon:focus { outline: none; }` block nested inside `@media (max-width: 540px)`. | Removed duplicate block from `src/styles/story.css`. | **Verified FIXED** (`npm run check` & `vite build` clean). |

**Total confirmed issues:** `5`  
**Total fixed & verified:** `5 / 5`  
**Remaining horizontal overflows (`280px–3440px`):** **`0 / 200`**  
**Remaining header overlaps (`280px–3440px`):** **`0 / 200`**  
**Remaining broken eager images:** **`0`**

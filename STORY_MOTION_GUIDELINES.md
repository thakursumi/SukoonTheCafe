# Sukoon The Cafe — Our Story Motion Guidelines (Phase 08)

- **Zero extra animation libraries:** Uses Phase 02 CSS reveal presets (`.motion-rise`, `.motion-curtain`, `.motion-img-zoom`), `useReveal` (`IntersectionObserver`), and one passive `scheduleRaf` scroll-progress hook inside `CoffeeCraftBand`.
- **Signature Moka-Pot Scroll Pour (`CoffeeCraftBand`):** Passive `scroll`/`resize` updates `--st-pour` (`0 → 1`), subtly tilting the moka pot (`0 → -18deg`) around spout origin `(11%, 23.6%)` and thickening/extending the espresso stream (`scaleY(0.45 → 1)`) cleanly into the center of the `Cup` SVG rim.
- **Coordinate-Locked Geometry (`11rem × 15.5rem`):**
  - Moka-pot spout tip: `(4.504rem, 1.664rem)`
  - `Cup` rim center: `(4.496rem, 11.104rem)` (horizontal delta `0.008rem`)
  - Stream runs `left: 4.5rem; top: 1.66rem; height: 9.52rem` → reaches `11.18rem` (overlaps `0.076rem` into the rim opening).
- **Early Reveal Safety:** `BrandPhilosophy` uses `{ threshold: 0.04, rootMargin: '0px 0px -10px 0px' }` so headings never stall invisible at the bottom edge of the viewport.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `useReveal` resolves immediately to `opacity: 1`; JS detaches scroll/resize listeners cleanly; CSS locks pot upright and sets stream `scaleY(1)` seamlessly into the cup opening.

# Scroll & Keyframe Animation Inventory — Phase 13

Total CSS `@keyframes`, `scroll` listeners, `IntersectionObserver` instances, and `rAF` sites inspected across `src/`.

## 1. Active Scroll-Driven & Ambient Systems

| Location | Mechanism | Purpose | Reduced-Motion Safe? |
| :--- | :--- | :--- | :--- |
| `Hero.tsx` + `hero.css` | Passive `scroll` + `scheduleRaf` (`--hero-progress`) | Hero depth scale, veil warmth, curved espresso horizon, copy fade | Yes (listener removed & vars reset) |
| `Hero.tsx` + `hero.css` | `IntersectionObserver` + `visibilitychange` | Pauses `hero-sun-drift`, `hero-crema-pulse`, `hero-steam-drift-{a,b}`, `hero-scroll-drip` | Yes |
| `Hero.tsx` | `onPointerMove` (`pointerType === 'mouse'`) | Restrained desktop depth parallax (`--hero-px`, `--hero-py`) | Yes |
| `Header.tsx` | Passive `scroll` + `scheduleRaf` | Sticky header scrolled shadow/surface state (`scrollY > 24`) | Yes |
| `SignatureShowcase.tsx` | Passive track `scroll` + `scheduleRaf` | Syncs carousel active dot & prev/next boundary state | Yes |
| `StorySections.tsx` | Passive `scroll` + `scheduleRaf` | Coordinate-locked moka-pot tilt & pour stream on `/about/` | Yes |
| `CraftStory.tsx` | Interactive 4-step CSS state transition | Beans → Counter → Espresso pour → Ceramic finish (`--craft-progress`) | Yes |
| `MenuPage.tsx` | `IntersectionObserver` | Highlights active category pill in sticky rail while scrolling | Yes (`getScrollBehavior()` on jump) |
| `MenuToolbar.tsx` | `scrollIntoView` (**fixed in Ph 13**) | Keeps active pill visible inside horizontal category rail | Yes (`getScrollBehavior()`) |
| `ContactPage.tsx` | `scrollIntoView` (**fixed in Ph 13**) | Smooth jump to `#enquiry-form` | Yes (`getScrollBehavior()`) |
| `TestimonialSection.tsx` | `scrollTo` (**fixed in Ph 13**) | Carousel slide scroll | Yes (`getScrollBehavior()`) |
| `Footer.tsx` + `footer.css` | `useAmbientPause` (**added in Ph 13**) | Pauses `sk-footer-steam` when offscreen or tab hidden | Yes |
| `Footer.tsx` | `window.scrollTo` | `Back to top` button using `getScrollBehavior()` | Yes |
| `src/styles.css` | `@supports (animation-timeline: view())` | Progressive `.menu-sheet` unfold wrapped in `prefers-reduced-motion: no-preference` | Yes |

## 2. Existing Unused / Legacy Modules (Preserved, Excluded from `dist/`)

- `src/lib/cup-scene.ts` — Legacy Three.js ceramic cup renderer (not imported anywhere in active app; hardened in Phase 04).
- `src/components/story/PourStory.tsx` — Legacy pre-Phase 08 pour section (superseded by `src/components/story/StorySections.tsx`; zero imports).

## 3. Fixes Applied in Phase 13

1. Replaced all 3 unconditional `behavior: 'smooth'` calls (`ContactPage.tsx`, `MenuToolbar.tsx`, `TestimonialSection.tsx`) with `getScrollBehavior()`.
2. Added `useAmbientPause` to `Footer.tsx` so `sk-footer-steam` pauses offscreen and when tabs are hidden.
3. Added `will-change: auto` overrides on mobile hero (`<=959px`) and globally under `prefers-reduced-motion: reduce`.
4. Added `@media print` visibility overrides and unified `.sk-btn .link-arrow` hover transitions in `motion.css`.
5. Added subtle SVG hover scale (`1.08`) to footer nav icons in `footer.css`.

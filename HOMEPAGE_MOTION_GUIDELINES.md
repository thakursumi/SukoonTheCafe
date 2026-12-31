# Sukoon The Cafe — Homepage Motion Guidelines (Phase 05)

All Phase 05 homepage motion builds on Phase 02's token system ([tokens.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/tokens.css), [motion.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/motion.css), [useReveal.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/lib/useReveal.ts)) and **zero extra JS animation libraries** (zero GSAP, zero Three.js, zero scroll hijacking).

---

## 1. Motion Patterns Applied Across Homepage Sections

| Section | Pattern | Mechanism | Properties |
| --- | --- | --- | --- |
| `BrandIntro`, `CraftStory`, `MenuDiscovery`, `StoryPreview` | Scroll-triggered masked image unveiling | `.motion-curtain` + `useReveal` (`IntersectionObserver`) | `opacity`, `clip-path` (`780ms` `--ease-editorial`) |
| All section headers & staggered cards | Calm upward entrance | `.motion-rise` + `--stagger-index` (`≤ 4`) | `opacity`, `transform: translate3d` (`560ms`, `65ms` step) |
| `SignatureShowcase` | Swipe / button / keyboard carousel + card lift | Native CSS `scroll-snap-type: x proximity` + `smooth` `scrollTo` + fine-pointer lift | `scrollLeft`, `transform`, `box-shadow`, `border-color` |
| `FindYourSukoon` & `CommunitySection` | Subtle editorial photo zoom | `.motion-img-zoom` (fine-pointer gated) | `transform: scale(1.035)` |
| `CraftStory` | Interactive photo crossfade & progress hairline | Active-step `--craft-progress` (`0.25 → 1.0`) + `.home-craft__slide` | `opacity`, `transform: scale`, `scaleY` (`420ms` `--ease-editorial`) |
| `MenuDiscovery` | Interactive category tab preview | `.home-menu__panel` crossfade + gentle label/arrow nudge | `opacity`, `transform` |
| `GalleryPreviewSection` | Polaroid organic print settle | Slight initial rotations (`-1.6°` to `+1.8°`) straightening to `0°` on fine-pointer hover | `transform`, `box-shadow` |
| `CraftStory` & `ClosingCta` | Ambient calm steam float | `@keyframes home-gentle-float` (`4.8–5.2s ease-in-out infinite`) | `opacity`, `transform: translate3d` |
| `OutletDiscovery` | On-demand inline map reveal | Conditional React mount + crisp border hover | zero background iframe cost when collapsed |

---

## 2. Guardrails & Reduced Motion

1. **Zero scroll hijacking or pinning:** Natural document scroll runs natively everywhere from `320px` to `1920px`.
2. **Stagger cap (`≤ 4` steps):** Prevents lower cards from stalling out of view.
3. **Fine-pointer hover gating:** Hover lifts/straightening/overlays live inside `@media (hover: hover) and (pointer: fine)`; mobile touch devices display captions cleanly at rest.
4. **Universal `prefers-reduced-motion: reduce`:**
   - `useReveal` initializes immediately to `visible: true` (`opacity: 1`).
   - `.home-craft__steam` & `.home-closing__steam` animations disable cleanly.
   - `.home-craft__progress-fill` shows full solid height (`scaleY(1)`).
   - Carousel `scrollTo` uses `behavior: 'instant'`.
   - All transitions & hover transforms collapse cleanly to static states.

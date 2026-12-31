# Motion Component Library — Phase 13

**CSS Primitives:** `src/styles/motion.css`  
**React Primitives & Hooks:** `src/components/motion/MotionPrimitives.tsx` + `src/lib/useReveal.ts`

## 1. Hooks

| Hook | Source | Responsibility |
| :--- | :--- | :--- |
| `useReveal<T>(options)` | `src/lib/useReveal.ts` | `IntersectionObserver` one-shot visibility trigger; immediately reveals when `prefersReducedMotion()` or `IntersectionObserver` is unavailable. |
| `useAmbientPause<T>(ref)` | `src/components/motion/MotionPrimitives.tsx` | Pauses infinite ambient CSS loops (`Hero`, `Footer`) when scrolled offscreen or `document.hidden === true`. |

## 2. Reusable React Components

| Component | Variants / Props | Purpose |
| :--- | :--- | :--- |
| `<Reveal>` | `variant: 'fade' \| 'rise' \| 'curtain'`, `staggerIndex`, `threshold` | Staggered GPU-composited scroll entrances. |
| `<TextReveal>` | `delayMs`, `className` | Masked editorial line entrance preserving full semantic text, selection, and screen-reader access. Uses `padding-bottom: 0.14em; margin-bottom: -0.14em` to prevent serif descender clipping. |
| `<ImageReveal>` | `threshold`, `className` | Curtain `clip-path` + gentle `scale(1.045) → 1` settle with zero layout shift (parent owns aspect ratio). |

## 3. Global CSS Motion Classes (`src/styles/motion.css`)

- `.motion-page` — Lightweight route entrance (`6px` vertical + opacity fade, `320ms`, non-blocking, instant navigation).
- `.motion-fade` / `.motion-rise` / `.motion-curtain` — Scroll reveal states.
- `.motion-text-mask` / `.motion-text-line` — Masked editorial typography reveal.
- `.motion-image-reveal` — Curtain-masked photographic settle.
- `.motion-lift` — Restrained fine-pointer (`hover: hover` + `pointer: fine`) card hover lift (`-3px`).
- `.motion-img-zoom` — Gentle `scale(1.035)` image zoom on desktop hover only.
- `.motion-accordion-panel` — Smooth CSS `grid-template-rows: 0fr → 1fr` expansion (zero JS height measurement).
- `.sk-btn .link-arrow` — Unified arrow glide on primary/secondary button hover.
- `.sk-ambient-paused` — Universal pause helper for decorative animations.
- `@media print` — Forces `opacity: 1`, `transform: none`, `clip-path: none` on all reveal classes so printed pages never hide content.

## 4. Cursor & Magnetic Interaction Decision

Custom cursor replacement and aggressive magnetic button snapping were **intentionally omitted**. Fine desktop pointers already receive subtle hero cup/copy parallax (`event.pointerType === 'mouse'`), directional button fills, arrow glides, and image zooms — keeping click targets predictable and luxury hospitality calm.

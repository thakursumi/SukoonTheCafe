# Animation Performance Report — Phase 13

## 1. Optimization Principles Enforced

- **Compositor-only properties:** Transforms (`translate3d`, `scale`, `rotate`), `opacity`, and `clip-path` — zero animated `top`/`left`/`width`/`height` layout thrashing.
- **Passive coalesced scroll listeners:** Every `scroll` listener uses `{ passive: true }` and `scheduleRaf()` so at most one DOM read/write executes per animation frame.
- **Offscreen & hidden-tab pausing:** Both `Hero` and `Footer` pause infinite CSS loops via `IntersectionObserver` + `document.visibilitychange`.
- **Mobile GPU memory savings:** Cleared `will-change: auto` on non-translating mobile hero layers (`<=959px`) and under `prefers-reduced-motion: reduce`.
- **Zero permanent JS animation loops:** Zero `requestAnimationFrame` loops running idle; `rAF` fires strictly on user scroll/resize input.
- **Minimal bundle overhead:**
  - `index-DYzyt6il.js`: **`77.99 kB`** raw / **`21.30 kB`** gz (`+0.45 kB` raw / `+0.12 kB` gz vs. Phase 12)
  - `index-GsvZINdF.css`: **`135.91 kB`** raw / **`23.24 kB`** gz (`+1.78 kB` raw / `+0.25 kB` gz vs. Phase 12)
  - `GalleryPage-CjUFkXLP.css`: **`10.81 kB`** raw / **`2.66 kB`** gz
  - `BAD_DIST_LIBS`: **`NONE`** (`three`, `gsap`, `zod` absent)

## 2. Measurement Honesty Note

We do **not** claim verified `60 FPS` runtime frame timings because Chrome DevTools Performance trace capture is pending approval of Chrome's remote debugging dialog. Actual production build size, bundle composition, CSS property choices, passive/rAF patterns, and offscreen pausing **are** verified directly from tool output.

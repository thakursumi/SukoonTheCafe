# Sukoon The Cafe — Hero Motion System (Phase 04)

Implementation: [Hero.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/hero/Hero.tsx) & [hero.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/hero.css)  
Engine: **Pure GPU-composited CSS animations + passive `requestAnimationFrame` CSS custom properties** (zero GSAP, zero Three.js, zero continuous JS `rAF` loops, zero scroll hijacking).

---

## 1. Coordinated Non-Blocking Entrance

All essential content mounts immediately readable — no mandatory intro screen, no loading curtain, no `opacity: 0` delay on the hero LCP image:

| Element | Delay (`--hero-delay`) | Duration & Easing | Animated Properties |
| --- | --- | --- | --- |
| Hero coffee photograph | `0ms` | `1150ms` desktop / `950ms` mobile `--ease-editorial` | `scale(1.055 → 1)` (**no opacity fade** — instant LCP paint!) |
| Eyebrow (cities) | `0ms` | `780ms` `--ease-editorial` | `opacity: 0.01 → 1`, `translate3d(0, 14px → 0, 0)` |
| Headline Line 1 (`A little pause.`) | `50ms` | `850ms` `--ease-editorial` | Masked `translate3d(0, 72% → 0, 0)` + `opacity` |
| Headline Line 2 (*`A lot of Sukoon.`*) | `130ms` | `850ms` `--ease-editorial` | Masked `translate3d(0, 72% → 0, 0)` + `opacity` |
| Supporting copy | `190ms` | `780ms` `--ease-editorial` | `opacity`, `translate3d` |
| Dual CTAs | `260ms` | `780ms` `--ease-editorial` | `opacity`, `translate3d` |
| Scroll cue (desktop) | `340ms` | `780ms` `--ease-editorial` | `opacity`, `translate3d` |

*Line mask containers use `overflow: clip; padding-bottom: 0.14em; margin-bottom: -0.14em;` so italic serif descenders are never clipped.*

---

## 2. Signature Peaceful Coffee Motion Loops

1. **Volumetric Rising Steam (`.hero__steam-plume--a/b/c/d`):** Four soft blurred radial cream wisps (`filter: blur(11px)` desktop / `8px` mobile) locked inside `.hero__media-anchor` directly above the ceramic cup rim. Offset durations (`8.8s`, `10.4s`, `9.6s`, `11.2s`) and negative delays (`0s`, `-3.2s`, `-5.7s`, `-7.1s`) curl softly upward (`hero-steam-drift-a/b`) and blend organically into the cup's photographed steam.
2. **Golden-Hour Window Sunlight Drift (`.hero__sun-drift`):** Diagonal warm highlight sheen (`mix-blend-mode: soft-light`) gently breathing across the leaf shadow diagonal (`14s ease-in-out infinite`) using the standalone CSS `translate` property so it composes cleanly with pointer parallax `transform`.
3. **Latte Crema Warm Glimmer (`.hero__crema-glow`):** Whisper-subtle radial highlight pulsing softly across the rosetta microfoam (`9s ease-in-out infinite`).
4. **Pour-Inspired Scroll Cue Bead (`.hero__scroll-bead`):** Vertical espresso hairline drop gliding down a `2.35rem` muted track (`2.6s` `--ease-editorial` infinite).

**Offscreen & hidden-tab power saving:** An `IntersectionObserver` (`threshold: 0.02`) paired with `document.visibilitychange` toggles `.hero.is-paused`, setting `animation-play-state: paused` on all four ambient loops whenever the hero scrolls out of view or the tab is backgrounded.

---

## 3. Scroll-Driven Storytelling & Pointer Depth

- **Scroll parallax (`--hero-progress: 0 → 1`):** Computed via passive `scroll` / `resize` listeners throttled through `scheduleRaf()`:
  - **Photo stage (`.hero__media-frame`):** `scale(1.02 → 1.105)` + `translate3d(..., +54px, 0)`.
  - **Copy column (`.hero__copy`):** `translate3d(..., -44px, 0)` + `opacity: 1 → 0.22`.
  - **Warm espresso veil (`.hero__scroll-veil`):** `opacity: 0 → 0.62` (desktop) / `0 → 0.35` (mobile).
  - **Organic curved espresso horizon (`.hero__horizon`):** Convex SVG rim matching `#382319` expands via `scaleY(0.42 → 1.17)` seamlessly into `#story` with zero pinning, zero layout shift, and zero scroll hijacking.
- **Restrained pointer parallax (`--hero-px`, `--hero-py`):** Mouse/fine-pointer only (`event.pointerType === 'mouse'`), drifting photo stage (`+0.45x / +0.35y`), sunlight beam (`-0.5x / -0.4y`), and copy (`-0.22x / -0.18y`), smoothly settling to `0px` on `pointerleave`.

---

## 4. Bespoke CTA Micro-Interactions

- **Primary (`Explore Menu`):** Solid espresso pill with fluid left-to-right `.hero__cta::before` curtain fill (`420ms` `--ease-editorial`), subtle `-1px` elevation lift, deepened shadow, and custom SVG diagonal arrow sliding `translate3d(2.5px, -2.5px, 0)`.
- **Secondary (`Find a Café`):** Cream-glass pill with espresso hairline border, smooth left-to-right espresso ink sweep inverting text/icon to cream, and custom SVG pin icon nudging `-1.5px` upward.
- Selector specificity uses `.sk-btn.hero__cta-primary:hover:not(:disabled):not([aria-disabled="true"])` and `.sk-btn.hero__cta-secondary:hover:not(:disabled):not([aria-disabled="true"])` so hero hover styles always win over base `.sk-btn` utility states in `components.css`.

---

## 5. Reduced Motion Compliance

Under `@media (prefers-reduced-motion: reduce)`:
- All entrance, photo-settle, steam, sunlight, crema-glow, and scroll-bead keyframes are disabled (`animation: none !important`).
- Scroll/pointer transforms and opacity reset cleanly; JS detaches `scroll`/`resize` listeners and resets `--hero-progress`, `--hero-px`, and `--hero-py` to `0`.
- `.hero__cta::before` is hidden (`display: none !important`) — preventing the hidden sweep overlay from sticking visible — and high-specificity instant hover overrides keep `Find a Café` crisp cream-outlined at rest and high-contrast solid espresso with cream text on hover (verified visually in Chrome DevTools).

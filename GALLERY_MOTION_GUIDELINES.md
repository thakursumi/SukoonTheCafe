# Sukoon The Cafe — Gallery Motion Guidelines (Phase 09)

- **Zero extra JS animation libs:** CSS transitions + `useReveal` (`IntersectionObserver` with `{ threshold: 0.06, rootMargin: '0px 0px -10px 0px' }`).
- **Card reveal:** `.motion-rise` staggered gently (`index % 4`, max 3 steps) so lower rows never stall invisible.
- **Fine-pointer hover polish:** Subtle `-4px` card lift + `scale(1.035)` image zoom + expand badge scale — gated inside `@media (hover: hover) and (pointer: fine)` so touch devices keep clean captions and expand icons visible at rest.
- **Lightbox:** Calm opacity fade (`sk-fade-in`) + smooth zoom transform (`--ease-editorial`); zero jarring bounces or scroll hijacking.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** All animations/transitions collapse instantly, images stay `opacity: 1`, and zoom remains usable cleanly (`scale(1.5)` instant toggle).

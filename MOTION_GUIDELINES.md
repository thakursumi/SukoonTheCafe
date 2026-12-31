# Sukoon The Cafe — Motion Design Guidelines (Phase 02)

Implementation files: [src/styles/motion.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/motion.css), [src/lib/motion.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/lib/motion.ts), [src/lib/useReveal.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/lib/useReveal.ts)

---

## 1. Motion Temperament: "Slow Pour"

Sukoon's motion should feel like crema settling or warm light moving across a wooden table — deliberate, unhurried, and calm. No bouncing springs, no abrupt pops, no scroll hijacking.

### Core Timing & Easing Tokens
| Token | Value | Use Case |
| --- | --- | --- |
| `--duration-instant` | `90ms` | Press micro-feedback |
| `--duration-fast` | `180ms` | Hover color/border swaps, arrow nudges, focus transitions |
| `--duration-base` | `320ms` | Route fade-in, modal/drawer open, accordion expand, image fade-in |
| `--duration-slow` | `560ms` | Scroll-triggered `.motion-fade` and `.motion-rise` reveals |
| `--duration-editorial` | `780ms` | `.motion-curtain` image mask reveal, slow image hover zoom |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default calm deceleration |
| `--ease-gentle` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Ambient/subtle transitions |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Quick, clean exits |
| `--stagger-step` | `65ms` | Offset between sequential lines/cards via `--stagger-index` |

---

## 2. Preset Catalog

| Preset | Mechanism | GPU-Safe Properties | Notes |
| --- | --- | --- | --- |
| **Fade-in** (`.motion-fade`) | CSS + `useReveal` | `opacity` | Calm reveal for body/editorial blocks |
| **Staggered text reveal** (`.motion-rise` + `--stagger-index`) | CSS + `useReveal` | `opacity`, `transform` (`translate3d`) | Keep stagger ≤ 5 items so content never stalls |
| **Image mask reveal** (`.motion-curtain`) | CSS + `useReveal` | `opacity`, `clip-path` | Top-to-bottom gentle unveiling |
| **Subtle parallax** (`.motion-parallax`) | `scheduleRaf` + `--parallax-y` | `transform` (`translate3d`) | Limit travel to `±16–28px`; disable on mobile if heavy |
| **Button hover/press** (`.sk-btn`) | CSS transition | `background-color`, `border-color`, `transform` | `1px` settle on `:active` |
| **Card interaction** (`.motion-lift`, `.motion-img-zoom`) | CSS hover gated to fine pointers | `transform`, `box-shadow` | Never relies on hover for essential info or touch UX |
| **Accordion expansion** (`.motion-accordion-panel`) | CSS grid-rows (`0fr` → `1fr`) | Composited clip | Smooth height without JS layout measurements |
| **Modal / Lightbox / Menu drawer** | CSS `@keyframes sk-drawer-in` | `opacity`, `transform` | Native `<dialog>` backdrop fade + subtle rise |
| **Page transitions** (`.motion-page`) | CSS `@keyframes sk-fade-in` | `opacity` | Keyed by `location.pathname` in `App.tsx`; zero layout shift |

---

## 3. Reduced Motion & Performance Guardrails

1. **`prefers-reduced-motion: reduce` is mandatory:** Every CSS animation/transition collapses cleanly to instant visible state (`opacity: 1; transform: none; clip-path: none`), `useReveal` initializes to `visible: true`, `PourStory` removes its scroll listener, and `Hero` skips importing `three` and `gsap` altogether.
2. **No layout-property animation:** Never animate `width`, `height`, `top`, `left`, or `margin`. Use `transform`, `opacity`, `clip-path`, or grid-rows.
3. **One animation engine rule:** Keep CSS + lazy-loaded GSAP (only for complex scroll narratives like the hero/story); avoid adding Motion (`framer-motion`) globally alongside GSAP. Evaluate in Phase 11 whether to simplify Hero and swap GSAP for CSS/`LazyMotion`.
4. **Never gate critical content behind scroll reveals:** Ensure above-the-fold hero headings and primary CTAs render immediately at `opacity: 1`.
5. **Respect offscreen tabs:** Pause WebGL/rAF loops when `document.hidden === true` or outside viewport via `IntersectionObserver`.

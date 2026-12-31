# Global Animation Architecture — Phase 13

**Project:** Sukoon The Cafe  
**Motion Language:** *Slow Living* — rising coffee steam, golden-hour light drift, calm ceramic settling, unhurried editorial reveals.

## 1. Technology Choice (Zero Heavy Runtime Bloat)

- **Active production stack:** Native CSS keyframes/transitions, CSS `transform`/`opacity`/`clip-path`, `IntersectionObserver`, passive `scroll` listeners coalesced with `requestAnimationFrame` (`scheduleRaf`), and native `<dialog>` transitions.
- **Intentionally excluded from client bundle (`BAD_DIST_LIBS: NONE`):** `three`, `gsap`, and `zod` do **not** ship in `dist/assets/`. No third-party smooth-scroll hijack library (e.g., Lenis) was added — native browser scrolling preserves keyboard, anchor, touch, modal scroll-lock, and Google Maps iframe ergonomics.

## 2. Synchronized Motion Tokens (`src/styles/tokens.css` ↔ `src/lib/motion.ts`)

| Token | Value | Use |
| :--- | :--- | :--- |
| `--duration-instant` | `90ms` | Press / tactile feedback |
| `--duration-fast` | `180ms` | Hover states, underlines, arrow glides, icons |
| `--duration-base` | `320ms` | Route entrance, accordions, modals, filter chips |
| `--duration-slow` | `560ms` | Scroll reveals (`fade`, `rise`) |
| `--duration-editorial` | `780ms` | Hero line reveals, masked text, image curtain reveals |
| `--stagger-step` | `65ms` | Sequential reveal stagger (`--stagger-index`) |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary Sukoon calm-deceleration curve |
| `--ease-gentle` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Ambient coffee/light drift |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Exit transitions |

## 3. Centralized Utilities (`src/lib/motion.ts`)

- `REDUCED_MOTION_QUERY` — `'(prefers-reduced-motion: reduce)'`
- `prefersReducedMotion()` — SSR-safe media query helper
- `subscribeReducedMotion(cb)` — live listener for OS/browser motion-preference changes
- `getScrollBehavior()` — returns `'instant'` under reduced motion, `'smooth'` otherwise (**used across all programmatic scrolls; `UNCONDITIONAL_SMOOTH_SCROLL: NONE`**)
- `scheduleRaf(callback)` — coalesces burst scroll/resize callbacks into one `requestAnimationFrame`
- `motionTokens` — numeric JS mirror of CSS motion tokens

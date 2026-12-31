# Sukoon The Cafe — Design System Architecture (Phase 02)

**Creative Concept:** *"Slow Living — The Sukoon Experience"*  
**Last Updated:** 2026-12-30  
**Implementation Root:** `src/styles/` & `src/components/ui/`

---

## 1. Design Philosophy

Sukoon's visual system translates the feeling of pausing over a warm cup in a quiet arched alcove into a restrained, editorial digital experience:

- **Warmth & Hospitality:** Soft cream paper grounds (`#F4E4CA`) paired with deep roasted espresso (`#382319`), accented by caramel (`#D6B07A`), latte (`#A67350`), and muted olive (`#73785D`).
- **Editorial Luxury:** High-contrast condensed serif display typography (`Instrument Serif`) balanced by calm geometric-humanist UI sans (`DM Sans`) and authentic Devanagari (`Noto Sans Devanagari`) for `सुकून`.
- **Restraint over Ornament:** Hairline rules, flat tactile paper surfaces, sharp-yet-soft radii (`2px`/`6px`/`10px` cards, pill buttons/badges), and subtle grain texture. Zero Bootstrap-style puffy cards, zero glassmorphism, zero neon/random gradients, zero heavy SaaS drop shadows.
- **Accessibility First:** Every text/background pairing meets **WCAG 2.1 AA (≥4.5:1)** or **AAA (≥7:1)**; minimum `44×44px` interactive targets; visible focus rings; strict `prefers-reduced-motion` support.

---

## 2. Layered CSS Cascade

Loaded in strict cascade order from [src/styles.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles.css):

| Layer | File | Responsibility |
| --- | --- | --- |
| 1 | `src/styles/tokens.css` | Core palette, AA semantic surfaces/text/borders, statuses, shadows, fluid typography, spacing, containers, radii, z-index, motion tokens |
| 2 | `src/styles/typography.css` | `h1`–`h6` hierarchy, `.t-hero`..`.t-price` utilities, `tabular-nums`, `text-wrap: balance/pretty` |
| 3 | `src/styles/layout.css` | `.sk-container*`, `.sk-section-*`, `.surface-*` themes, `.sk-grid-2/3/4`, `.sk-editorial-split`, `.sk-stack`, `.sk-cluster`, `.sk-full-bleed` |
| 4 | `src/styles/motion.css` | GPU-only keyframes & presets (`.motion-page`, `.motion-fade`, `.motion-rise`, `.motion-curtain`, `.motion-lift`, `.motion-img-zoom`, `.motion-parallax`, `.motion-accordion-panel`) |
| 5 | `src/styles/graphics.css` | `.sk-arch-frame`, `.sk-divider`, `.sk-ring-watermark`, `.sk-surface-linen` |
| 6 | `src/styles/components.css` | `.sk-btn*`, `.sk-card*`, `.sk-section-heading`, `.sk-badge*`, `.sk-image-frame*`, `.sk-accordion`, `.sk-tabs`, `.sk-filter-*`, `.sk-field`, `.sk-search`, `.sk-modal`, `.sk-tooltip`, `.sk-carousel-*`, `.sk-skeleton`, `.sk-state` |
| 7 | `src/styles.css` + `src/gallery.css` | Existing route chrome consuming centralized tokens (zero hardcoded colors) |

---

## 3. Core Systems Summary

- **Color & Contrast:** See [DESIGN_TOKENS.md](file:///Users/sumitthakur/Documents/SukoonTheCafe/DESIGN_TOKENS.md) for full hex specs & verified WCAG ratios.
- **Brand Voice & Graphics:** See [BRAND_GUIDELINES.md](file:///Users/sumitthakur/Documents/SukoonTheCafe/BRAND_GUIDELINES.md).
- **UI Primitives & APIs:** See [COMPONENT_LIBRARY.md](file:///Users/sumitthakur/Documents/SukoonTheCafe/COMPONENT_LIBRARY.md).
- **Motion Choreography:** See [MOTION_GUIDELINES.md](file:///Users/sumitthakur/Documents/SukoonTheCafe/MOTION_GUIDELINES.md).
- **Photography & Asset Specs:** See [PHOTOGRAPHY_ART_DIRECTION.md](file:///Users/sumitthakur/Documents/SukoonTheCafe/PHOTOGRAPHY_ART_DIRECTION.md).

---

## 4. Responsive Breakpoint Architecture

| Breakpoint Tier | Target Viewports | Primary Adaptations |
| --- | --- | --- |
| Compact Mobile | `320px`, `375px` | `--header: 64px`; compact brand mark (`32px`); arrow hidden on header CTA at `≤350px`; single-column grids; tighter `PourStory` rail |
| Standard Mobile | `390px`, `430px` | Single-column editorial splits, 2×2 gallery grid, `44px` minimum touch targets, overflow-safe `minmax(0, 1fr)` tracks |
| Tablet | `768px` | Full desktop header nav enabled; 2-col grids (`.sk-grid-3/4` collapse to 2-col) |
| Laptop / Desktop | `1024px`, `1280px` | Full 3/4-col grids, asymmetrical `.sk-editorial-split`, `--header: 76px` |
| Wide Desktop | `1440px`, `1920px` | Content capped cleanly at `--container-default` (`82rem`) / `--container-wide` (`100rem`) with generous fluid gutters |

---

## 5. Governance Rules for Phases 03–16

1. **Zero hardcoded colors** in components or CSS — add semantic tokens to `src/styles/tokens.css` only.
2. **Never use raw `--palette-latte` (`#A67350`) or `--palette-olive` (`#73785D`) for small text on cream** — use `--text-accent` (`#7E4F33`, `5.50:1`) and `--text-olive` (`#4F563D`, `6.15:1`) instead.
3. **Prefer `src/components/ui/` primitives** over ad-hoc markup so focus management, ARIA, and motion rules stay uniform.
4. **Never add generic shadows or heavy rounded cards** (`border-radius` stays `0–10px` on content surfaces, `999px` on pill buttons/chips/badges).
5. **Test both light (`surface-paper`) and dark (`surface-espresso`) contexts** for every new section.

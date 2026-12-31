# Accessibility Audit Report — Phase 15

Audited against key **WCAG 2.2 AA** criteria via automated Chromium DOM checks (`7/7` routes), Phase 13 reduced-motion audits, and Phase 14 responsive/reflow checks.

> **Honesty notice:** Automated DOM checks do **not** establish full WCAG 2.2 AA legal compliance. Manual assistive-technology testing (VoiceOver, NVDA, TalkBack) on real hardware remains required before formal compliance claims.

## 1. Automated Results Across All 7 Indexable Routes

| Route | `<h1>` Count | Missing `alt` | Unlabeled Inputs | Unlabeled Buttons |
| :--- | :---: | :---: | :---: | :---: |
| `/` | `1` | `0` | `0` | `0` |
| `/about/` | `1` | `0` | `0` | `0` |
| `/menu/` | `1` | `0` | `0` | `0` |
| `/gallery/` | `1` | `0` | `0` | `0` |
| `/locate-us/` | `1` | `0` | `0` | `0` |
| `/locate-us/raipur/` | `1` | `0` | `0` | `0` |
| `/contact/` | `1` | `0` | `0` | `0` |

## 2. Verified Controls & Standards

- **Landmarks & Skip Link:** `<header>`, `<nav>` (labeled), `<main id="main">`, `<footer>`, and keyboard-visible skip-to-content link.
- **Color Contrast:** Verified AA/AAA token pairs in `src/styles/tokens.css` (`13.34:1` ink on cream, `5.50:1` latte text on cream, `11.81:1` cream on espresso, `7.28:1` caramel on espresso).
- **Focus & Modals:** `:focus-visible` outlines globally; native `<dialog>` focus trapping + `Escape` + focus restoration on mobile nav drawer, menu detail modal, and gallery lightbox.
- **Forms:** Accessible `<label>` bindings, `aria-invalid`, `aria-describedby`, `role="alert"` error text, roving-tabindex `1–5` rating `radiogroup`.
- **Reflow & Motion:** `0 px` horizontal overflow (`280px–3440px` and `640px` 200% zoom equivalent), `16px` mobile inputs/selects (no iOS zoom), `11/11` animated stylesheets respect `prefers-reduced-motion: reduce`, `UNCONDITIONAL_SMOOTH_SCROLL: NONE`.

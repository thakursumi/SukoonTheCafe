# Sukoon The Cafe — Design Tokens Reference (Phase 02)

Source of truth: [src/styles/tokens.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/tokens.css)  
Hardcoded hex check: **0 hardcoded colors** remain in `src/` outside `tokens.css` (CSS source of truth) and `src/lib/cup-scene.ts` (Three.js material constants).

---

## 1. Color Palette Tokens

### Raw Brand Palette
| Token | Value | Notes |
| --- | --- | --- |
| `--palette-cream` | `#f4e4ca` | Primary background |
| `--palette-cream-light` | `#faf2e4` | Elevated card / input surface |
| `--palette-cream-warm` | `#ebd6b4` | Secondary warm band |
| `--palette-cream-muted` | `#e4ceac` | Secondary text on Espresso |
| `--palette-espresso` | `#382319` | Primary dark surface & brand anchor |
| `--palette-espresso-deep` | `#2a1912` | Pressed dark button / deep scrim |
| `--palette-espresso-ink` | `#2b1a12` | Highest-contrast body text |
| `--palette-espresso-soft` | `#483024` | Dark hover / dark card surface |
| `--palette-latte` | `#a67350` | Decorative borders, dividers, icons |
| `--palette-latte-light` | `#c6926c` | Latte accent on Espresso |
| `--palette-latte-text` | `#7e4f33` | Accessible Latte text on Cream |
| `--palette-caramel` | `#d6b07a` | Accent band / secondary button / dark accent |
| `--palette-caramel-soft` | `#dfc092` | Caramel hover |
| `--palette-caramel-deep` | `#b88c52` | Caramel active |
| `--palette-olive` | `#73785d` | Optional botanical accent (decorative/large) |
| `--palette-olive-light` | `#b7be9e` | Olive accent on Espresso |
| `--palette-olive-text` | `#4f563d` | Accessible Olive text / solid fill |

### Ceramic & Artwork Harmony Tokens
| Token | Value | Purpose |
| --- | --- | --- |
| `--ceramic-base` | `#d6a780` | `Cup` SVG body |
| `--ceramic-shade` | `#a66d48` | `Cup` SVG handle & shadow |
| `--ceramic-rim` | `#efd3b3` | `Cup` SVG rim |
| `--ceramic-glaze` | `#edc6a1` | `Cup` SVG inner sheen |
| `--surface-gallery` | `#f4e8d4` | Gallery room backdrop matching `gallery-counter.svg` |
| `--surface-counter` | `#dac09e` | Gallery room counter floor matching `gallery-counter.svg` |

---

## 2. Verified WCAG 2.1 Contrast Ratios

Computed programmatically via relative luminance formula:

| Foreground | Background | Ratio | WCAG Grade |
| --- | --- | --- | --- |
| `#2B1A12` (`--palette-espresso-ink`) | `#F4E4CA` (`--palette-cream`) | **13.34:1** | AAA |
| `#382319` (`--palette-espresso`) | `#F4E4CA` (`--palette-cream`) | **11.81:1** | AAA |
| `#594235` (`--text-secondary`) | `#F4E4CA` | **7.45:1** | AAA |
| `#6E5343` (`--text-muted`) | `#F4E4CA` | **5.63:1** | AA |
| `#7E4F33` (`--palette-latte-text`) | `#F4E4CA` | **5.50:1** | AA |
| `#4F563D` (`--palette-olive-text`) | `#F4E4CA` | **6.15:1** | AA |
| `#2E5A3D` (`--state-success-fg`) | `#F4E4CA` | **6.35:1** | AA |
| `#8F2E24` (`--state-error-fg`) | `#F4E4CA` | **6.50:1** | AA |
| `#7A4F12` (`--state-warning-fg`) | `#F4E4CA` | **5.68:1** | AA |
| `#382319` | `#FAF2E4` (`--palette-cream-light`) | **13.28:1** | AAA |
| `#594235` | `#EBD6B4` (`--palette-cream-warm`) | **6.57:1** | AA |
| `#382319` | `#D6B07A` (`--palette-caramel`) | **7.28:1** | AAA |
| `#382319` | `#DFC092` (`--palette-caramel-soft`) | **8.50:1** | AAA |
| `#F4E4CA` | `#382319` | **11.81:1** | AAA |
| `#F4E4CA` | `#2A1912` (`--palette-espresso-deep`) | **13.48:1** | AAA |
| `#F4E4CA` | `#483024` (`--palette-espresso-soft`) | **9.74:1** | AAA |
| `#E4CEAC` (`--text-inverse-muted`) | `#382319` | **9.65:1** | AAA |
| `#D6B07A` (`--text-inverse-accent`) | `#382319` | **7.28:1** | AAA |
| `#C6926C` (`--palette-latte-light`) | `#382319` | **5.43:1** | AA |
| `#B7BE9E` (`--palette-olive-light`) | `#382319` | **7.64:1** | AAA |
| `#F4E4CA` | `#7E4F33` | **5.50:1** | AA |
| `#F4E4CA` | `#4F563D` | **6.15:1** | AA |
| `#F4E4CA` | `#8F2E24` | **6.50:1** | AA |
| `#F4E4CA` | `#2E5A3D` | **6.35:1** | AA |

*Note: Raw `#A67350` (`3.24:1` on cream) and raw `#73785D` (`3.67:1` on cream) are restricted strictly to non-text borders, graphics, and large decorative accents.*

---

## 3. Typography Tokens

| Token | Value | Leading | Tracking |
| --- | --- | --- | --- |
| `--text-hero` | `clamp(4.8rem, 16vw, min(15.5rem, 32svh))` | `0.78` | `-0.065em` |
| `--text-display` | `clamp(3rem, 6.9vw, 6.5rem)` | `0.96` | `-0.035em` |
| `--text-h1` | `clamp(3.2rem, 8.5vw, 7.5rem)` | `0.96` | `-0.035em` |
| `--text-h2` | `clamp(2.45rem, 5.2vw, 4.75rem)` | `0.96` | `-0.035em` |
| `--text-h3` | `clamp(1.75rem, 3.2vw, 2.5rem)` | `1.08` | `-0.02em` |
| `--text-h4` | `clamp(1.35rem, 2.2vw, 1.75rem)` | `1.08` | `-0.02em` |
| `--text-h5` | `1.15rem` | `1.3` | `0` |
| `--text-h6` | `0.95rem` | `1.3` | `0.04em` |
| `--text-product` | `clamp(1.4rem, 2.5vw, 1.9rem)` | `1.08` | `-0.01em` |
| `--text-body-lg` | `clamp(1.0625rem, 1.6vw, 1.25rem)` | `1.6` | `0` |
| `--text-body` | `1rem` | `1.6` | `0` |
| `--text-body-sm` | `0.9rem` | `1.5` | `0` |
| `--text-nav` | `0.85rem` | `1` | `0` |
| `--text-button` | `0.875rem` | `1` | `0.015em` |
| `--text-caption` | `0.8125rem` | `1.4` | `0` |
| `--text-label` | `0.72rem` | `1.2` | `0.16em` |
| `--text-price` | `1.0625rem` (`tabular-nums`) | `1.2` | `0` |

---

## 4. Spacing, Radii, Elevation & Z-Index

- **Spacing steps:** `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`24px`), `--space-6` (`32px`), `--space-7` (`48px`), `--space-8` (`64px`), `--space-9` (`88px`), `--space-10` (`120px`).
- **Section rhythm:** `--space-section-sm` (`clamp(2.5rem, 5.5vw, 4.5rem)`), `--space-section-md` (`clamp(3.5rem, 7.5vw, 6.75rem)`), `--space-section-lg` (`clamp(4.25rem, 9.5vw, 8.5rem)`).
- **Containers:** `--container-narrow` (`42rem`), `--container-reading` (`65ch`), `--container-default` (`82rem`), `--container-wide` (`100rem`), `--gutter` (`clamp(1.25rem, 5.5vw, 5rem)`).
- **Radii:** `--radius-none` (`0`), `--radius-xs` (`2px`), `--radius-sm` (`6px`), `--radius-md` (`10px`), `--radius-lg` (`16px`), `--radius-arch` (`999px 999px 0 0`), `--radius-pill` (`999px`).
- **Shadows:** `--shadow-paper` (offset stamp), `--shadow-print` (gallery print), `--shadow-popover` (mobile dropdown / tooltip), `--shadow-dialog` (modal / lightbox).
- **Z-Index:** `--z-base` (`1`), `--z-sticky` (`5`), `--z-header` (`10`), `--z-skip` (`12`), `--z-popover` (`20`), `--z-lightbox` (`40`), `--z-tooltip` (`50`).
- **Motion:** `--duration-instant` (`90ms`), `--duration-fast` (`180ms`), `--duration-base` (`320ms`), `--duration-slow` (`560ms`), `--duration-editorial` (`780ms`), `--ease-editorial` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--ease-gentle`, `--ease-exit`, `--stagger-step` (`65ms`).

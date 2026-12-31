# Sukoon The Cafe — Component Library Catalog (Phase 02)

Barrel export: [src/components/ui/index.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/ui/index.ts)  
Stylesheet: [src/styles/components.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/components.css)  
*Note: All primitives are tree-shaken automatically until imported on a page. Zero new dependencies added.*

---

## 1. Buttons & Links

| Component | File | Variants / Props | Key A11y & States |
| --- | --- | --- | --- |
| `Button` | `src/components/ui/Button.tsx` | `variant`: `primary` \| `secondary` \| `outline` \| `ghost` \| `icon`; `size`: `sm` \| `mobile`; `loading`, `disabled` | `>=44px` touch target, `aria-busy`, spinner, dark-surface override inside `.surface-espresso` |
| `ButtonLink` | `src/components/ui/Button.tsx` | Same visual variants rendered as React Router `<Link>` | Keyboard focus ring, hover/active states |
| `ExternalButtonLink` | `src/components/ui/Button.tsx` | Same variants for external HTTPS links (`showArrow`) | `target="_blank" rel="noopener noreferrer"` + `.sr-only` notice |
| `TextLink` / `ExternalLink` | `src/components/ui/TextLink.tsx` | Editorial arrow links with animated `↗` | `>=44px` min-height, safe external attrs & arrow spacing |

---

## 2. Cards

`Card`, `CardBody`, and `CardMeta` ([src/components/ui/Card.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/ui/Card.tsx)):
- `product` — hairline-bordered elevated cream card for menu items (supports `flush` image header + `.t-price`)
- `bestseller` — caramel-tinted surface with offset paper shadow
- `category` — warm secondary surface for menu section gateways
- `outlet` — borderless top-ruled editorial listing for city locations
- `experience` — cream surface for lifestyle/occasion storytelling
- `gallery` — print-mat framed card with soft photo shadow
- `testimonial` — serif pull-quote card (for **verified** customer quotes only; never populate with invented reviews)

Supports `interactive` (`motion-lift` hover lift restricted to `(hover: hover) and (pointer: fine)`).

---

## 3. Interactive Components

| Component | File | Behavior & Accessibility |
| --- | --- | --- |
| `Accordion` | `src/components/ui/Accordion.tsx` | Single or `multiple` open, smooth grid-row transition (`.motion-accordion-panel`), `aria-expanded`/`aria-controls`/`role="region"` |
| `Tabs` | `src/components/ui/Tabs.tsx` | Full WAI-ARIA `tablist`/`tab`/`tabpanel`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, roving `tabIndex` |
| `CategoryFilter` | `src/components/ui/CategoryFilter.tsx` | Pill filter chips with `aria-pressed`, `role="group"`, `44px` touch floor |
| `SearchInput` | `src/components/ui/SearchInput.tsx` | Accessible labeled `type="search"` input with inline clear button |
| `TextField`, `TextAreaField`, `SelectField` | `src/components/ui/FormField.tsx` | Labels, hints, `role="alert"` error messages, `aria-invalid`, `aria-describedby`, disabled states |
| `Modal` | `src/components/ui/Modal.tsx` | Native `<dialog>` with `showModal()`, Escape/backdrop close, `aria-labelledby`, smooth entrance |
| `Tooltip` | `src/components/ui/Tooltip.tsx` | Hover + focus-visible + Escape dismiss, `role="tooltip"` & `aria-describedby` |
| `CarouselControls` | `src/components/ui/CarouselControls.tsx` | Accessible Prev/Next icon buttons + pagination dots (ready for Embla Carousel in Phases 07–08) |

---

## 4. Supporting Components & Brand Graphics

| Component | File | Purpose |
| --- | --- | --- |
| `SectionHeading` | `src/components/ui/SectionHeading.tsx` | Eyebrow (`t-label`) + `h1`/`h2`/`h3` + lead copy (`left` \| `center`) |
| `Divider` | `src/components/ui/Divider.tsx` | `hairline` \| `bean` \| `sprig` editorial separators |
| `ImageFrame` | `src/components/ui/ImageFrame.tsx` | Aspect ratios `hero` (`16/9`), `wide` (`21/9`), `landscape` (`4/3`), `editorial` (`3/2`), `square` (`1/1`), `portrait` (`4/5`), `arch` (`3/4` arch); warm placeholder & decode fade-in |
| `Skeleton` | `src/components/ui/Skeleton.tsx` | `line` \| `title` \| `image` shimmer (respects `prefers-reduced-motion`) |
| `StateNotice` | `src/components/ui/StateNotice.tsx` | `empty` (`role="status"`) and `error` (`role="alert"`) blocks with optional CTA |
| `StatusBadge` | `src/components/ui/StatusBadge.tsx` | `neutral` \| `olive` \| `success` \| `warning` \| `error` (AA verified) |
| `ArchFrame`, `CoffeeBeanMark`, `SteamWisp`, `CoffeeRingMark`, `BotanicalSprig` | `src/components/ui/BrandGraphics.tsx` | Original lightweight inline SVG graphics |
| `Cup`, `Emblem`, `ErrorBoundary`, `LoadingState` | `src/components/ui/` | Core Phase 01 foundation primitives aligned to Phase 02 tokens |

---

## 5. Recommended Adoption Map (Phases 03–10)

- **Phase 03 (Nav/Header/Footer):** `ButtonLink`, `ExternalButtonLink`
- **Phase 04 (Hero):** `ButtonLink` (`primary` + `outline`), `SteamWisp`, `SectionHeading`
- **Phase 05 (Storytelling):** `ArchFrame`, `Divider`, `CoffeeRingMark`, `useReveal`
- **Phase 06 (Interactive Menu):** `Tabs`, `CategoryFilter`, `SearchInput`, `Card (product/bestseller)`, `StatusBadge`
- **Phase 07–08 (Highlights & Gallery):** `CarouselControls` + Embla, `ImageFrame`, `Modal`
- **Phase 09 (Outlets):** `Card (outlet)`, `Accordion`, `StatusBadge`, `ExternalButtonLink`
- **Phase 10 (Contact & Forms):** `TextField`, `TextAreaField`, `SelectField`, `Button` (`loading`), `StateNotice`

# Sukoon The Cafe — Global Layout Guidelines (Phase 03)

## 1. Shared Global Shell (`SiteLayout`)

Every public route renders through [src/components/layout/SiteLayout.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/layout/SiteLayout.tsx):

```text
<div className="site-shell">              (flex column, min-height: 100svh)
  <a className="skip-main" href="#main">  (first focusable control)
  <Header instagram={...} />              (sticky dynamic header + MobileNavDrawer)
  <main id="main" tabIndex={-1}>          (flex: 1 0 auto, overflow-x: clip, scroll-margin-top: --header)
    <div key={location.pathname} className="motion-page">
      {routeContent}
    </div>
  </main>
  <Footer instagram={...} />              (sticky-bottom naturally via flex column)
</div>
```

### Why `SiteLayout` Guarantees Consistency
- **Zero footer floating:** Short pages (`Contact`, `Track Order`, `404`) push `<Footer>` naturally to the bottom of `100svh`.
- **Consistent sticky offset:** `scroll-margin-top: var(--header)` keeps hash jumps and skip-link focus cleanly below the sticky masthead.
- **No horizontal leak:** `overflow-x: clip` on `.site-main` prevents section graphics from widening the viewport while preserving sticky positioning on `<Header>`.
- **Zero duplicate chrome:** No page renders its own `<Header>`, `<Footer>`, or skip-link.

---

## 2. Page Width & Spacing Standards

| Container Class | Max Width | Typical Use |
| --- | --- | --- |
| `.sk-container--narrow` | `42rem` | Focused editorial notes, future contact form |
| `--container-reading` | `65ch` | Long-form story paragraphs |
| `.wrap` / `.sk-container` | `82rem` | Standard page content (`Menu`, `Gallery`, `Locate Us`, `Home` sections) |
| `.sk-container--wide` | `100rem` | Header masthead chrome (`--gutter` fluid horizontal padding) |

- **Fluid horizontal gutter:** `--gutter: clamp(1.25rem, 5.5vw, 5rem)` (`10–12px` compact mobile override inside header bar at `≤720px`).
- **Inner page vertical rhythm:** `PageShell` applies `.inner-page` (`padding-block: clamp(2.8rem, 8vw, 7rem)`), aligning `<h1>` cleanly below the header with zero mystery top gaps.
- **Full-bleed sections:** Edge-to-edge cream/espresso/caramel backgrounds sit outside `.wrap`; text always sits inside `.wrap` or `.sk-container`.

---

## 3. Route Transition Policy

- Subtle `.motion-page` animation (`sk-page-enter`: `opacity: 0 → 1` + `translate3d(0, 6px, 0) → 0`, `320ms`, `--ease-editorial`).
- Uses `opacity` + `transform` only — **never** delays navigation, never introduces artificial loading screens, never blanks out content, and collapses immediately under `prefers-reduced-motion: reduce`.
- Route changes scroll to `(0, 0)` and move focus to `<main>` (`preventScroll: true`) for screen-reader route announcements; hash links (`#story`, `#category-1`) scroll cleanly inside `requestAnimationFrame`.
- Browser Back/Forward works seamlessly with React Router history and auto-closes the mobile drawer.

---

## 4. Breakpoint System

- `≥ 960px`: Full 3-column desktop header + centered navigation links + `Find a Café ↗` CTA.
- `721px – 959px`: Tablet header (`76px` height) with `Find a Café ↗` CTA + animated hamburger → full-screen editorial drawer.
- `360px – 720px`: Mobile header (`64px` height) with `Find a Café ↗` CTA + animated hamburger → full-screen editorial drawer.
- `≤ 359px`: Ultra-compact mobile header (`64px` height) hiding the CTA arrow `↗` so logo + CTA + `44px` hamburger fit effortlessly inside `320px`.

---

## 5. Heading Hierarchy & Footer Boundary

- Every route renders **one** `<h1>` (`Home`: hero wordmark, `Menu`: `The Menu`, `Gallery`: `Inside Sukoon`, `Our Story`: `A little room to unwind.`, `Locate Us`: `Find a Café`, `Contact`: `Contact`, `Track Order`: `Order tracking`, `404`: `Page unavailable`).
- Footer markup remains untouched in Phase 03 (scheduled for its dedicated redesign phase), preserving all existing verified links and `Instagram ↗`.

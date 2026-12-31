# Sukoon The Cafe — Hero Architecture (Phase 04)

## 1. Creative & Engineering Decision: Photorealistic Editorial Coffee Hero vs Legacy WebGL 3D

Before Phase 04, the homepage hero rendered a flat unshaded Three.js cylinder (`MeshBasicMaterial`) driven by GSAP `ScrollTrigger` (`pin: true`). That approach bundled **484.7 KB raw (`121.7 KB` gzip) of `three`** and **118.8 KB raw (`47.0 KB` gzip) of `gsap`**, offered no coffee photography or conversion CTAs, carried WebGL failure risk in GPU-restricted environments, and caused transient pin-offset artifacts during rapid resize/reload.

**Phase 04 final architecture:**
- **Zero WebGL, zero Three.js, zero GSAP on the homepage** (initial critical JS cut to **295.9 KB raw / 94.3 KB gzip**, **−69.8% raw / −67.1% gzip** vs the original 981 KB live baseline).
- **Original photorealistic coffee hero photography** (`hero-cup-*`, matte cream speckled stoneware latte cup with rosetta microfoam, golden-hour olive-leaf shadows, linen texture, two roasted coffee beans, and delicate sunlit steam).
- **Responsive art direction:**
  - **Desktop (`≥960px`):** Full-bleed sunlit cream canvas with directional cream scrim on the left copy zone, seamless feathered sides on ultrawides (`≥1792px`), and an aspect-locked `1344/756` stage so ambient steam & crema glow stay pixel-pinned over the cup rim.
  - **Tablet & Mobile (`<960px`):** Vertical editorial split — unobstructed cream grain copy & dual CTAs above a symmetrical double-hairline **arched alcove frame** (`border-radius: var(--radius-arch)`, echoing Sukoon's real arched seating in `window-seating.webp`) cradling an art-directed `756×756` square crop of the cup, saucer, steam, and both beans.
- **Organic bottom horizon:** Curved espresso SVG (`fill: var(--palette-espresso)`) rising smoothly via `--hero-progress` directly into `#story` (`A little room to unwind.`) with zero hairline gap and zero scroll hijacking.
- **Functional dual CTAs:**
  - Primary: `Explore Menu` (`routes.menu` → `/menu/`) with custom SVG diagonal arrow & espresso curtain sweep.
  - Secondary: `Find a Café` (`routes.outlets` → `/locate-us/`) with custom SVG location pin & ink-invert hover sweep.

---

## 2. Structural Component Tree

Implemented in [Hero.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/components/hero/Hero.tsx) and [hero.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/hero.css), with minor seamless header top-wash in [navigation.css](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/styles/navigation.css):

```text
<section className="hero surface-paper" aria-labelledby="hero-title" data-ambient="active|paused">
  <div className="hero__media-shell">            (Full-bleed bg desktop / Arched frame <960px)
    <div className="hero__media-frame">          (Pointer/scroll parallax + ultrawide feather mask)
      <div className="hero__media-anchor">       (Aspect-locked 1344/756 desktop, 1/1 mobile)
        <HeroMedia />                            (<picture> AVIF/WebP OR Cup SVG fallback on error)
          ├── <picture className="hero__picture">
          ├── <span className="hero__crema-glow" aria-hidden="true" />
          └── <HeroSteamLayer />                 (4 volumetric blurred cream wisps pinned to rim)
      </div>
      <span className="hero__sun-drift" aria-hidden="true" />
      <span className="hero__scroll-veil" aria-hidden="true" />
    </div>
    <span className="hero__scrim" aria-hidden="true" />
  </div>

  <div className="hero__inner wrap">
    <div className="hero__copy">
      <p className="hero__eyebrow t-label">Kanker · Raipur · Bhilai · Jagdalpur</p>
      <h1 id="hero-title" className="hero__title">
        <span className="hero__title-mask"><span className="hero__title-line">A little pause.</span></span>
        <span className="hero__title-mask"><span className="hero__title-line hero__title-accent">A lot of Sukoon.</span></span>
      </h1>
      <p className="hero__lead">Handcrafted coffee, comforting flavours and moments worth slowing down for.</p>
      <div className="hero__actions">
        <ButtonLink to="/menu/" variant="primary" className="hero__cta hero__cta-primary">Explore Menu ↗</ButtonLink>
        <ButtonLink to="/locate-us/" variant="outline" className="hero__cta hero__cta-secondary">Find a Café</ButtonLink>
      </div>
    </div>
    <a href="#story" className="hero__scroll-cue">   (In-flow below copy, desktop only)
      <span className="hero__scroll-track"><span className="hero__scroll-bead" /></span>
      <span>Scroll to explore</span>
    </a>
  </div>

  <div className="hero__horizon" aria-hidden="true">
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none"><path ... /></svg>
  </div>
</section>
```

---

## 3. WebGL Failure Protection & Hardened Legacy Modules

1. **Primary hero immunity:** Zero WebGL contexts are created on `/`, eliminating context-creation errors, blank canvases, and crashes in GPU-restricted browsers.
2. **Legacy 3D module hardening** (kept unused and **excluded from `dist/`**):
   - [webgl.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/lib/webgl.ts): `detectWebGLCapabilities()` probes WebGL 2 → WebGL 1 → `experimental-webgl` on a detached canvas with `failIfMajorPerformanceCaveat: false`, returns `{ available, version, lowPower }`, and immediately calls `WEBGL_lose_context?.loseContext()`.
   - [cup-scene.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/lib/cup-scene.ts): wrapped `new THREE.WebGLRenderer` in `try/catch` (returning `null` on failure), added `webglcontextlost` (`event.preventDefault()`) / `webglcontextrestored` listeners with clean removal on `dispose()`, geometry-segment reduction + `1.0` DPR cap for low-power/mobile viewports, `isLost()` guard, and full geometry/material/renderer disposal.
3. **Image-failure fallback (`onError`):** Displays a warm cream/caramel radial canvas with the ceramic `Cup` SVG and rising steam layer (`role="img"` with accessible label) — never a broken image icon or blank hero.
4. **Reduced motion (`prefers-reduced-motion: reduce`):** All entrance, ambient, scroll, pointer, and horizon animations collapse cleanly; `.hero__cta::before` sweep layers are hidden (`display: none`) and high-specificity `:hover` overrides preserve crisp WCAG AA contrast on both buttons.

---

## 4. Brand Integrity & Asset Swappability

- The hero beverage image is an original studio-style coffee still (no people, no fictional café rooms, no text/logos) — never misrepresented as an outlet photograph of Kanker, Raipur, Bhilai, or Jagdalpur.
- The superseded watercolor sketch hero variants (`hero-editorial-*.avif/webp`) were removed from `public/media/`; the original `public/media/gallery-cafe-sketch.jpg` remains untouched.
- Future owner-shot hero photography can be dropped directly into `public/media/hero-cup-*.{avif,webp}` with zero layout or motion code changes.

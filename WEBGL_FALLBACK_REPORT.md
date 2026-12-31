# WebGL & 3D Fallback Report — Phase 13

## 1. Active Production Architecture

- **Production WebGL usage:** **None required.** Neither `three` nor `gsap` appears in `dist/assets/` (`BAD_DIST_LIBS: NONE`).
- **Why:** Photorealistic graded AVIF/WebP hero photography + GPU-composited CSS volumetric steam, crema glow, sunlight drift, and curved horizon achieved richer warmth, lower GPU cost, faster LCP, and **zero WebGL context-creation failures** in GPU-restricted environments.
- **Complete no-WebGL experience:** 100% of pages (`/`, `/about/`, `/menu/`, `/gallery/`, `/locate-us/`, `/locate-us/:slug/`, `/contact/`, `/track-order/`) render and animate identically with WebGL disabled.

## 2. Hardened Legacy 3D Utilities (Retained, Excluded from Bundle)

Inspected in `src/lib/webgl.ts` and `src/lib/cup-scene.ts`:

- **`detectWebGLCapabilities()`:** Checks `WebGLRenderingContext`, detects `lowPower` (`<=720px` or `<=4` CPU cores), probes `webgl2`/`webgl` inside `try/catch`, and immediately releases the probe context via `WEBGL_lose_context`.
- **`createCupScene()`:**
  - Safe `try/catch` around `THREE.WebGLRenderer` (returns `null` on failure).
  - Registers `webglcontextlost` (`preventDefault()`) and `webglcontextrestored` handlers.
  - Low-power geometry reduction (`48` vs `96` radial segments) and DPR cap (`1` on mobile/low-power, `1.5` desktop, `1.25M` max pixel cap).
  - Full `.dispose()` traverses meshes, disposing geometries, materials, listeners, and renderer cleanly.

## 3. Hero Image Failure Fallback

Even if hero photography fails to load on a restricted network, `Hero.tsx` switches cleanly via `onError` to `.hero__fallback` rendering the crisp inline `<Cup />` SVG illustration with warm radial glow and steam layer — never a blank hero.

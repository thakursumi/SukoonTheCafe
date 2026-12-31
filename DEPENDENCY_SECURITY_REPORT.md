# Dependency Security Report — Phase 15

**Method:** `npm audit --json` on repository `package-lock.json` (`2026-12-31`).

## 1. Summary

| Severity | Count |
| :--- | :---: |
| Critical | `0` |
| High | `0` |
| **Moderate** | **`1`** |
| Low | `0` |
| Info | `0` |

## 2. Moderate Finding Details

- **Package:** `mongoose` (direct backend dependency; **not** shipped in client `dist/assets/`).
- **Advisory:** `GHSA-5cx5-32j5-vrmm` — *"Own `__proto__` keys in query and aggregate options inject inherited options, bypassing application-side option filtering."*
- **Fix available:** `true` (non-breaking minor/patch upgrade via `npm update mongoose` / `npm audit fix`).
- **Actual risk in current code:** **Low** — `server/collections.ts` runs only static `.find({ 'content.published': true }).sort(...)` and `seed()` upserts with Zod-validated objects; no untrusted user query/aggregate option objects are passed to Mongoose.
- **Why not auto-updated here:** Repository tracks Windows x64 `node_modules/` in Git (`ISS-001`). Running `npm audit fix` on macOS ARM64 would overwrite tracked Windows binaries. Run `npm update mongoose` safely on your primary CI/Windows build environment (or untrack `node_modules/` first!).

## 3. Production Client Dependency Hygiene

- Only `react`, `react-dom`, and `react-router-dom` execute in the browser bundle.
- `gsap`, `three`, `zod`, `express`, and `mongoose` are **completely excluded** from `dist/assets/` (`BAD_DIST_LIBS: NONE`).

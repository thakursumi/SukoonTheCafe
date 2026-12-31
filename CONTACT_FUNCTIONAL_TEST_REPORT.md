# Contact Functional Test Report — Phase 11

**Date:** 2026-12-31  
**Environment:** macOS ARM64, Node `v20.20.2` (bundled via scratch `esbuild` for local API test execution), Vite `v7.3.8`, TypeScript `5.8`

## 1. Automated Verification Results

| # | Test Case | Result | Evidence |
| :--- | :--- | :--- | :--- |
| 1 | TypeScript check (`npm run check`) | **PASS** | `tsc --noEmit` exit `0` (includes `src`, `server`, `shared`, `api`) |
| 2 | Production Vite build (`vite build`) | **PASS** | `100` modules, `969ms`; `ContactPage` chunk `27.56 kB` raw / `8.73 kB` gz |
| 3 | Client bundle library audit | **PASS** | `BAD_DIST_LIBS: NONE` (`zod`, `three`, `gsap` absent from `dist/assets/`) |
| 4 | Hardcoded color audit | **PASS** | Zero hardcoded hex/rgb/rgba in `src/styles/contact.css` and `ContactSections.tsx` |
| 5 | Hero image dimension check | **PASS** | `window-seating.{webp,avif}` confirmed `748×1024`; `width`/`height` updated to match |
| 6 | `GET /api/enquiry` unconfigured status | **PASS** | `200`, `{ configured: false }` |
| 7 | `POST /api/enquiry` unconfigured honesty | **PASS** | `503 SERVICE_UNCONFIGURED` (never returns fake `200 OK`) |
| 8 | Valid enquiry + Resend HTTP mock | **PASS** | `201`, `SKN-YYYYMMDD-XXXXXX`, `reply_to` set, HTML `<script>` escaped, CRLF stripped |
| 9 | Valid anonymous feedback + separate inbox | **PASS** | `201`, routed to `ENQUIRY_FEEDBACK_TO_EMAIL`, `reply_to` omitted, rating included |
| 10 | Valid HTTPS webhook mock | **PASS** | `201`, `X-Sukoon-Webhook-Secret` header sent |
| 11 | Non-HTTPS webhook URL ignored | **PASS** | Dropped in `loadEnquiryConfig()`; `hasConfiguredChannel === false` |
| 12 | Valid database persistence adapter | **PASS** | `201`, `delivery: ['database']`, record persisted |
| 13 | Provider HTTP 500 error masking | **PASS** | `502 DELIVERY_FAILED`; zero API key or stack trace leakage |
| 14 | Empty required fields | **PASS** | `400 VALIDATION_ERROR` with `fieldErrors` (`name`, `email`, `message`) |
| 15 | Invalid email, invalid phone, `>2000` char message | **PASS** | `400 VALIDATION_ERROR` with matching `fieldErrors` |
| 16 | Honeypot filled | **PASS** | `400`, zero outbound provider calls |
| 17 | Rate limiter (`5` / `15` min) | **PASS** | First 5 allowed (`503`), 6th returns `429 RATE_LIMITED` + `Retry-After` |
| 18 | Origin restriction | **PASS** | Evil origin → `403`; same-origin & `ALLOWED_ORIGINS` → allowed |
| 19 | `415` / `400` invalid JSON / `413` >16KB / `405` | **PASS** | All 4 status codes verified accurately |
| 20 | Client validator parity (`enquiryValidation.ts`) | **PASS** | Matches server rules for enquiry, feedback, and outlet slugs |
| 21 | Live HTTP roundtrip (`api/enquiry.ts` & `api/feedback.ts`) | **PASS** | `GET /api/enquiry` `200`, `POST` `503`, `GET /api/feedback` `405`, `nosniff` header set |

*Summary:* **16/16** automated Node API/handler assertions passed (`ALL_TESTS_PASSED: 16`). Note: One test mock initially passed a body string with HTTP `204` (invalid in Node `Response` constructor), confirming our `catch` path returns `502`; corrected to `new Response(null, { status: 204 })` and re-ran cleanly.

## 2. Not Yet Verified (Reported Honestly)

- **Live external email delivery:** Not tested against a real Resend API key or real business inbox (credentials and authorized recipient not yet supplied).
- **Live MongoDB enquiry persistence:** Adapter logic passed in mocked unit test; not tested against a live MongoDB cluster.
- **Interactive Chrome visual QA (`320px`–`1920px`):** Pending alongside Phase 08 post-fix `/about/`, Phase 09 `/gallery/`, and Phase 10 `/locate-us/` & `/locate-us/:slug/` because Chrome DevTools MCP previously timed out waiting for the user to approve `"Allow remote debugging?"`. CSS media queries cover `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`, but visual rendering/overflow checks in a real browser have not yet been executed.
- **Live Express (`server/index.ts`) startup:** Blocked locally by Node `v20.20.2` (project requires Node `>=22.18.0` for direct `.ts` execution).

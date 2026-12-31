# Security Audit Report — Phase 15

## 1. Secret & Credential Hygiene Scan

- **Tracked `.env` / key / certificate files:** **`0`** (only dependency JS/TS files inside tracked `node_modules/` matched the word `credential`).
- **Hardcoded API keys / tokens / MongoDB creds pattern scan:** **`SECRET_PATTERN_HITS: NONE`** across all `src/`, `shared/`, `server/`, `api/`, `index.html`, and docs.
- **Zero secrets exposed to frontend:** Only public `VITE_*` build-time flags exist; `RESEND_API_KEY`, `ENQUIRY_WEBHOOK_SECRET`, and `MONGODB_URI` stay strictly server-side.

## 2. Security Headers Hardened (`vercel.json` & `server/index.ts`)

| Header | Value | Verified |
| :--- | :--- | :--- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; frame-src 'self' https://www.google.com; object-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests` *(without `upgrade-insecure-requests` on local HTTP Express)* | **Tested live across 7 routes × 2 viewports: `cspViolations: []`** |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` (`vercel.json`) | Configured |
| `X-Content-Type-Options` | `nosniff` | Verified |
| `X-Frame-Options` | `SAMEORIGIN` | Verified |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Verified |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(self)` *(fixed from `geolocation=()`)* | Verified |
| `Cache-Control` (`/api/*`) | `no-store` | Configured in both Vercel & API handlers |

## 3. Backend / Form Security Summary (Verified in Phase 11, `16/16` Tests)

- Zod v4 server-side schema validation, `16 KB` body cap (`413`), strict `Content-Type: application/json` (`415`), method restrictions (`405`), `Origin` validation (`403`, no wildcard CORS), honeypot anti-spam (`400`, zero outbound calls), salted SHA-256 IP rate limiter (`5 / 15 min`), HTML escaping (`escapeHtml`), CRLF stripping (`stripCrlf`), HTTPS-only webhooks, generic safe `502` error masking, zero PII logging, and honest `503 SERVICE_UNCONFIGURED`.

## 4. Remaining Security Notes

- **Dependency finding:** 1 moderate `mongoose` advisory (`GHSA-5cx5-32j5-vrmm`) — see `DEPENDENCY_SECURITY_REPORT.md`.
- **Serverless rate limiting:** In-memory per-instance; add Vercel Firewall rules or Redis/Upstash KV before high-traffic launch.
- **CSP note:** `'unsafe-inline'` in `style-src` supports React inline CSS custom properties (`--stagger-index`, `--hero-delay`, `--craft-progress`); `script-src` stays strictly `'self'` with zero `'unsafe-inline'` or `'unsafe-eval'`.

# Contact Security & Privacy Report — Phase 11

## 1. Implemented Protections

| Control | Implementation | Verification |
| :--- | :--- | :--- |
| Server-side schema validation | Zod v4 `enquiryPayloadSchema` in `shared/enquiry.ts` (`strict` enums, trimmed lengths, email/phone format, conditional required rules) | Automated tests (`400 VALIDATION_ERROR` + `fieldErrors`) |
| Request size limit | `16,384` bytes (`ENQUIRY_LIMITS.maxBodyBytes`) in both `express.json()` and `api/enquiry.ts` stream reader | Automated test (`413 PAYLOAD_TOO_LARGE`) |
| Content-Type enforcement | Rejects non-`application/json` payloads | Automated test (`415 UNSUPPORTED_MEDIA_TYPE`) |
| Method restriction | `GET`/`POST` on `/api/enquiry`, `POST`-only on `/api/feedback` | Automated test (`405 METHOD_NOT_ALLOWED`) |
| Rate limiting | Sliding-window in-memory limiter (`5` requests / `15` min default) keyed by SHA-256 salted hash of IP (bounded `5000` buckets) | Automated test (`429` + `Retry-After`) |
| Anti-spam honeypot | Hidden `website` field (`aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`); non-empty rejects with `400` and triggers zero outbound calls | Automated test (`called === false`) |
| Output encoding / XSS prevention | `escapeHtml()` applied to every field rendered in email HTML body | Automated test (`<script>` escaped to `&lt;script&gt;`) |
| Email header injection prevention | `stripCrlf()` strips `\r`, `\n`, `\u2028`, `\u2029` from subject and contact headers | Automated test |
| Origin restriction | Rejects cross-origin `Origin` headers unless matching request `host` or explicit `ALLOWED_ORIGINS` (no wildcard `*` CORS) | Automated test (`403 FORBIDDEN_ORIGIN`) |
| HTTPS-only webhook | `loadEnquiryConfig()` drops non-`https://` webhook URLs | Automated test |
| Safe error handling | Provider errors return generic `502 DELIVERY_FAILED`; logs omit PII, tokens, and response bodies | Automated test (no secret/stacktrace leakage) |
| Duplicate submission guard | Client `isSubmittingRef` + disabled loading submit button | Implemented in `ContactSections.tsx` |
| Client bundle isolation | `zod` kept strictly server-side; zero secrets prefixed with `VITE_` | Verified (`BAD_DIST_LIBS: NONE`) |
| Security response headers | `X-Content-Type-Options: nosniff`, `Cache-Control: no-store` on API responses | Automated HTTP roundtrip test |

## 2. Privacy & Data Minimization

- Collects only fields needed to review and respond to an enquiry or private feedback (`phone` optional; `name`/`email` optional for feedback).
- Does **not** collect payment details, government IDs, passwords, or geolocation data.
- Displays a clear inline privacy notice stating purpose and explicitly flagging that formal legal privacy policy copy is pending owner approval.
- Server logs record only `{ provider, status, referenceId }` on failure — never customer names, emails, phones, or message bodies. Raw client IPs are salted + SHA-256 hashed in memory for rate limiting.

## 3. Known Production Hardening Limitations (Flagged Honestly)

1. **Serverless rate limiting is per-instance:** On Vercel Serverless Functions, in-memory `Map` limits do not synchronize across cold starts or concurrent regions. Add Vercel Firewall rate limiting or Upstash/Redis KV before high-traffic launch.
2. **No CAPTCHA / Turnstile:** Only honeypot + rate limit + origin guard are active. Add an approved bot challenge (e.g., Cloudflare Turnstile) if real spam occurs after launch.
3. **Client IP trust:** `api/enquiry.ts` reads the first `x-forwarded-for` entry; confirm reverse-proxy header behavior on your final hosting provider.
4. **Formal legal review required:** Privacy notice copy, retention period, and GDPR/DPDP Act compliance language require business-owner and legal sign-off.
5. **No CSRF token required yet:** Endpoints accept only `application/json` (not simple form-encoded posts) and enforce strict `Origin` checks.

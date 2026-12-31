# Enquiry & Feedback API Documentation — Phase 11

Shared business logic lives in `server/enquiryService.ts`, validated by `shared/enquiry.ts` (Zod v4). Mounted on both **Express** (`server/index.ts`) and **Vercel Serverless Functions** (`api/enquiry.ts`, `api/feedback.ts`).

## 1. Endpoints

| Method | Path | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/enquiry` | Returns `{ "configured": boolean }` (no secrets, no PII, `Cache-Control: no-store`). |
| `POST` | `/api/enquiry` | Validates and delivers/stores a customer enquiry or feedback payload. |
| `POST` | `/api/feedback` | Same handler with `submissionType: "feedback"` enforced server-side. |

## 2. Request Format (`POST`, `application/json`, max `16,384` bytes)

```json
{
  "submissionType": "enquiry",
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "+91 98765 43210",
  "outletSlug": "raipur",
  "category": "menu",
  "message": "Could you share more details about espresso options?",
  "website": ""
}
```

### Field Rules

| Field | Enquiry | Feedback | Constraints |
| :--- | :--- | :--- | :--- |
| `submissionType` | `'enquiry'` (default) | `'feedback'` | Enum `enquiry \| feedback` |
| `name` | Required | Optional | Trimmed, `2–100` chars (when provided) |
| `email` | Required | Optional | Trimmed lowercase valid email, max `160` chars |
| `phone` | Optional | Optional | `/^\+?[0-9\s().-]+$/`, `7–15` digits, max `24` chars |
| `outletSlug` | Default `'general'` | Default `'general'` | `general \| kanker \| raipur \| bhilai \| jagdalpur` |
| `category` | Default `'general'` | Forced `'feedback'` | `general \| menu \| outlet \| feedback \| other` |
| `rating` | Ignored | Required | Integer `1–5` |
| `message` | Required | Required | Trimmed; min `10` (enquiry) / `5` (feedback); max `2000` |
| `website` | Honeypot | Honeypot | Must be empty string; non-empty rejects with `400` |

## 3. Response Codes & Payloads

| HTTP Status | `code` | Meaning |
| :--- | :--- | :--- |
| `200` | — | `GET /api/enquiry` status check (`{ configured: boolean }`). |
| `201` | — | Accepted by at least one real channel: `{ ok: true, referenceId: "SKN-YYYYMMDD-XXXXXX", receivedAt, submissionType, delivery: ["email" \| "webhook" \| "database"] }`. |
| `400` | `INVALID_JSON` | Malformed JSON or non-object body. |
| `400` | `VALIDATION_ERROR` | Schema failure (includes `fieldErrors`) or honeypot triggered. |
| `403` | `FORBIDDEN_ORIGIN` | `Origin` header mismatches request host and `ALLOWED_ORIGINS`. |
| `405` | `METHOD_NOT_ALLOWED` | Unsupported HTTP method (`Allow` header included). |
| `413` | `PAYLOAD_TOO_LARGE` | Request body exceeds `16 KB`. |
| `415` | `UNSUPPORTED_MEDIA_TYPE` | Missing or non-JSON `Content-Type`. |
| `429` | `RATE_LIMITED` | Exceeded per-IP rate limit (`Retry-After` header included). |
| `502` | `DELIVERY_FAILED` | Configured provider(s) threw/rejected; no secret or stack trace leaked. |
| `503` | `SERVICE_UNCONFIGURED` | No delivery channel or DB adapter is configured. **Never returns fake `200 OK`.** |

## 4. Runtime Note

- `package.json` targets Node `>=22.18.0` for direct `.ts` execution in `server/index.ts`.
- Vercel automatically routes `/api/enquiry` and `/api/feedback` ahead of SPA rewrites in `vercel.json`.
- On static-only builds without `/api` configured, submitting falls back honestly to the client's `unconfigured` banner with draft preservation, clipboard copy, Instagram DM link, and Find a Café link.

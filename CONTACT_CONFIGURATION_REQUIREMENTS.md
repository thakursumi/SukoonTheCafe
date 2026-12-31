# Contact Configuration Requirements — Phase 11

Nothing sensitive is committed to the repository. Set the applicable variables in your hosting dashboard (Vercel Project Settings → Environment Variables) or local `.env` before activating live message delivery.

## 1. Environment Variables

| Variable | Scope | Required? | Purpose |
| :--- | :--- | :--- | :--- |
| `RESEND_API_KEY` | Server-only | For email | Resend API key (do **not** prefix with `VITE_`). |
| `ENQUIRY_FROM_EMAIL` | Server-only | For email | Verified sender (e.g., `Sukoon The Cafe <hello@yourdomain.com>`). |
| `ENQUIRY_TO_EMAIL` | Server-only | For email | Authorized inbox receiving general enquiries. |
| `ENQUIRY_FEEDBACK_TO_EMAIL` | Server-only | Optional | Separate authorized inbox for private customer feedback. |
| `ENQUIRY_WEBHOOK_URL` | Server-only | Optional | Authorized `https://` endpoint receiving JSON records. |
| `ENQUIRY_WEBHOOK_SECRET` | Server-only | Optional | Sent in `X-Sukoon-Webhook-Secret` header. |
| `ENABLE_MONGODB_ENQUIRIES` | Server-only | Optional | `"true"` alongside `MONGODB_URI` to persist in Express `enquiries` collection. |
| `MONGODB_URI` | Server-only | Optional | MongoDB connection URI (Express hosting). |
| `ALLOWED_ORIGINS` | Server-only | Recommended | Comma-separated canonical origins (update when custom domain cuts over). |
| `ENQUIRY_RATE_LIMIT_MAX` | Server-only | Optional | Max requests per window per hashed IP (default `5`). |
| `ENQUIRY_RATE_LIMIT_WINDOW_MS` | Server-only | Optional | Window duration in ms (default `900000` / 15 min). |
| `VITE_ENABLE_ENQUIRY_API` | Build-time public | Optional | Set `"true"` once `/api/enquiry` is deployed & configured so `/contact/` fetches live readiness badge without 404 noise. |

## 2. Business-Owner Content & Approvals Required

- [ ] Official business email inbox(es) for enquiries and private customer feedback.
- [ ] Custom domain sender verification (DNS SPF/DKIM/DMARC) for `ENQUIRY_FROM_EMAIL`.
- [ ] Verified per-branch contact phone numbers (`E.164`, e.g., `+91...`) for Kanker, Raipur, Bhilai, and Jagdalpur.
- [ ] Official business WhatsApp number (if WhatsApp should be enabled as a quick-contact card).
- [ ] Verified street addresses, daily operating hours (`Asia/Kolkata`), and confirmed branch amenities.
- [ ] Legal review & approval of formal Privacy Policy text and data-retention period (email / MongoDB TTL).
- [ ] Decision on whether to enable future enquiry categories (corporate orders, events, group visits, partnerships, franchise enquiries).
- [ ] Decision on distributed rate limiting (Vercel Firewall / Upstash KV) if traffic grows.
- [ ] Safe live delivery test using an authorized test inbox before announcing the form as live.

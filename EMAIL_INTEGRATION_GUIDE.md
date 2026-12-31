# Email & Delivery Integration Guide — Phase 11

No third-party email SDK or paid package was added. `server/enquiryService.ts` supports three opt-in delivery/storage channels using built-in `fetch` and existing Mongoose.

## 1. Option A — Resend HTTP API (Recommended for Vercel Serverless)

Requires **all three** server-side environment variables:

```bash
RESEND_API_KEY=<server-only-resend-key>
ENQUIRY_FROM_EMAIL="Sukoon The Cafe <verified-sender@yourdomain.com>"
ENQUIRY_TO_EMAIL=<authorized-business-inbox@yourdomain.com>
# Optional separate inbox for private customer feedback:
ENQUIRY_FEEDBACK_TO_EMAIL=<authorized-feedback-inbox@yourdomain.com>
```

- Sends via `POST https://api.resend.com/emails` with an `8s` abort timeout.
- Sets `reply_to` only when the customer provided a valid email address.
- Uses `renderEnquiryEmail()` from `shared/enquiry.ts`:
  - Subject stripped of CR/LF/line-separator characters: `[Sukoon Website Enquiry] RAIPUR — Menu information (SKN-20261231-A1B2C3)`.
  - Branded cream/espresso HTML body with **all user fields HTML-escaped**.
  - Plain-text fallback body included for deliverability and accessibility.
  - Timestamp rendered in both `Asia/Kolkata` (`IST`) and ISO-8601 UTC.
- **Prerequisites before production cutover:**
  1. Verify a sender domain (SPF/DKIM/DMARC records) with Resend.
  2. Authorize recipient mailbox(es) with the business owner.
  3. Do NOT prefix keys with `VITE_`.

## 2. Option B — Authorized HTTPS Webhook

```bash
ENQUIRY_WEBHOOK_URL=https://your-authorized-endpoint.example.com/sukoon-enquiry
ENQUIRY_WEBHOOK_SECRET=<optional-shared-secret>
```

- Strictly rejects non-`https://` URLs inside `loadEnquiryConfig()`.
- Sends structured `AcceptedEnquiryRecord` JSON with header `X-Sukoon-Webhook-Secret` when configured.

## 3. Option C — Private MongoDB Storage (Express Hosting)

```bash
MONGODB_URI=mongodb+srv://...
ENABLE_MONGODB_ENQUIRIES=true
```

- Uses Mongoose collection `enquiries` inside `server/index.ts`.
- **Private only:** there is intentionally NO public `GET` endpoint exposing stored enquiries or feedback.
- Define a data retention/TTL policy with the business owner before enabling long-term storage.

## 4. Safe Testing Without Real Credentials

- Local automated tests mock `fetchImpl` and `persistence` adapters (`16/16 PASS`, see `CONTACT_FUNCTIONAL_TEST_REPORT.md`).
- **End-to-end live email delivery is NOT yet verified** because no real `RESEND_API_KEY`, sender domain, or recipient email address has been supplied. Do not announce email delivery as live until an owner-authorized test email arrives in the target inbox.
- No unsolicited customer auto-responder or marketing emails are sent.

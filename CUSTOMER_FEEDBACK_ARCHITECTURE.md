# Customer Feedback Architecture — Phase 11

## 1. Access Points

- Integrated directly into `/contact/` via an accessible two-tab `role="tablist"` mode switcher (`General Enquiry` / `Customer Feedback`) supporting click, `ArrowLeft`, and `ArrowRight` keyboard switching.
- Deep-linkable via `/contact/?mode=feedback` and `/contact/?mode=feedback&outlet=<slug>`.
- Also exposed as a dedicated endpoint `POST /api/feedback` (forces `submissionType: 'feedback'` server-side).

## 2. Collected Fields (Minimized)

| Field | Required | Validation |
| :--- | :--- | :--- |
| Outlet (`outletSlug`) | Defaults to `general` | `general \| kanker \| raipur \| bhilai \| jagdalpur` |
| Experience rating (`rating`) | Yes | Accessible `role="radiogroup"` (`1–5` with roving `tabIndex`, arrow keys, and descriptive labels) |
| Feedback message (`message`) | Yes | `5–2000` characters |
| Name (`name`) | Optional | `2–100` characters if supplied |
| Email (`email`) | Optional | Valid email, max `160` chars if supplied |
| Phone (`phone`) | Optional | `7–15` digits if supplied |
| Honeypot (`website`) | Hidden | Must remain empty |

## 3. Privacy & Anti-Fabrication Guarantees

- **Never auto-published:** No feedback submission is ever written to public testimonials, homepage sections, JSON-LD `aggregateRating`, or any public `GET` endpoint.
- **Dedicated inbox routing:** Supports optional `ENQUIRY_FEEDBACK_TO_EMAIL` so private operational feedback can route separately from general enquiries.
- **Explicit privacy notice:** Both the form sidebar and email template state that customer feedback is private and must not be published without customer permission.
- **Honest confirmation:** Displays `Thank you — feedback received` with a unique `SKN-...` reference ID **only** after HTTP `201` server acceptance.
- **No fabricated reviews:** Homepage and Contact page remain free of invented customer ratings or testimonials.

## 4. Future Owner Considerations

- Confirm whether feedback retention should live in email only, MongoDB (`enquiries` collection with an agreed TTL index), or an internal CRM webhook.
- Define an escalation workflow if a customer selects rating `1–2` and leaves contact details.

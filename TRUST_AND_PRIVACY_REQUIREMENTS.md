# Trust, Newsletter, and Privacy Requirements — Phase 12

## 1. Customer Trust Implemented Using Verified Facts Only

- **Verified locations:** Kanker, Raipur, Bhilai, and Jagdalpur with verified Google Maps pins, CIDs, and directions URLs.
- **Transparent menu pricing:** 131 verified menu items extracted from `full-menu.pdf` on `/menu/`.
- **Authentic photography tagging:** Gallery plates explicitly distinguish *Authentic Sukoon* vs. *Studio visual* vs. *Editorial art*.
- **Honest communication states:** `/contact/` never claims `"Message sent successfully"` unless an actual server delivery/storage channel returns HTTP `201`.
- **Zero fake trust signals:** No invented awards, certifications, customer counts, years in business, ratings, or testimonials.

## 2. Newsletter & Marketing Subscriptions

- **Status:** **Not implemented (intentionally omitted).**
- **Reason:** No approved newsletter/ESP platform, double opt-in workflow, or unsubscribe backend exists for Sukoon The Cafe. Adding a decorative signup box that fakes success would violate brand trust.

## 3. Data Collection & Third-Party Disclosure

| Feature | Data Touched | Third-Party Requests |
| :--- | :--- | :--- |
| Public browsing | None stored locally by site code | Google Fonts CSS/woff2; Google Maps `iframe` on `/locate-us/` & `/locate-us/:slug/` only |
| Nearest-café sorting | Browser geolocation (only after explicit user click; never sent to a server) | None |
| Contact & feedback form | Name, email, optional phone, outlet, category/rating, message (sent only on submit) | Configured server delivery channel only (Resend / HTTPS webhook / MongoDB when enabled) |
| Social links | Standard outbound `<a>` links only | None until clicked |

- **Cookie Banner Decision:** Omitted because the site sets no advertising or analytics tracking cookies. Re-evaluate immediately if analytics (e.g., GA4/Meta Pixel) are added later.

## 4. Policy & Legal Items Requiring Owner Approval

- [ ] Formal **Privacy Policy** text (data controller name, contact email, retention duration, grievance contact, DPDP Act 2023 applicability).
- [ ] **Terms of Use** (if desired by business owner).
- [ ] Confirmation of registered business entity name and GST/FSSAI details if required to display publicly.
- [ ] Approval to activate `privacyPolicyUrl` / `termsUrl` in `src/data/brand.ts` once published pages exist.
- [ ] Confirmation of official branch phone numbers, email addresses, WhatsApp number, and operating hours.

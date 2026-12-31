# Sukoon The Cafe — Outlet Data Verification Register (Phase 10)

All verified data originates directly from `shared/seed.ts` (official Google Maps pins/CIDs confirmed in prior phases). **Zero street addresses, phone numbers, hours, WhatsApp numbers, ratings, or amenities were invented.**

| Branch ID | Slug | City / State | Verified Coordinates | Google Maps CID | Address / Phone / Hours / Photos | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `sukoon-kanker` | `kanker` | Kanker, Chhattisgarh | `20.263561° N, 81.5017065° E` | `10629537099397726177` | Pending owner confirmation | `pin-verified-nap-pending` |
| `sukoon-raipur` | `raipur` | Raipur, Chhattisgarh | `21.2345127° N, 81.6513642° E` | `2962272393409291658` | Pending owner confirmation | `pin-verified-nap-pending` |
| `sukoon-bhilai` | `bhilai` | Bhilai, Chhattisgarh | `21.2191091° N, 81.3230708° E` | `5019773207424746558` | Pending owner confirmation | `pin-verified-nap-pending` |
| `sukoon-jagdalpur` | `jagdalpur` | Jagdalpur, Chhattisgarh | `19.0902751° N, 82.0260876° E` | `166886882962678756` | Pending owner confirmation | `pin-verified-nap-pending` |

- **Opening Hours Safety:** `getOutletOpenStatus()` calculates `Asia/Kolkata` status including overnight midnight crossings, and **returns `null`** whenever `schedule` is missing — ensuring `"Open now"` is **never** displayed without verified hours.
- **Distance Spot-Check (Haversine):** Kanker → Raipur verified at **`109.1 km`** straight line.

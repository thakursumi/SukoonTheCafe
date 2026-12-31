# Local SEO Verification — Phase 15

## 1. Branch Coverage (Chhattisgarh)

| Outlet | Route | Vercel Rewrite | Express Route | Sitemap Entry | Google Maps Pin & CID | JSON-LD `CafeOrCoffeeShop` |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| Kanker | `/locate-us/kanker/` | Added (Ph 15) | Added (Ph 15) | Included | Verified (`20.2636° N, 81.5017° E`) | Dynamic via `SeoHead.tsx` |
| Raipur | `/locate-us/raipur/` | Added (Ph 15) | Added (Ph 15) | Included | Verified (`21.2345° N, 81.6514° E`) | Dynamic via `SeoHead.tsx` |
| Bhilai | `/locate-us/bhilai/` | Added (Ph 15) | Added (Ph 15) | Included | Verified (`21.2191° N, 81.3231° E`) | Dynamic via `SeoHead.tsx` |
| Jagdalpur | `/locate-us/jagdalpur/` | Added (Ph 15) | Added (Ph 15) | Included | Verified (`19.0903° N, 82.0261° E`) | Dynamic via `SeoHead.tsx` |

## 2. Geolocation Header Fix (`Permissions-Policy`)

- `vercel.json` and `server/index.ts` previously sent `Permissions-Policy: camera=(), microphone=(), geolocation=()`, which **blocked** Phase 10's user-triggered **"Find nearest café"** button on live deployments.
- Fixed to **`geolocation=(self)`** while keeping camera and microphone disabled.

## 3. NAP Consistency & Owner-Pending Gaps

- **Consistent verified data:** Brand name (`Sukoon The Cafe`), state (`Chhattisgarh`), coordinates, Google Maps CIDs/directions, shared menu link (`/menu/`), and Instagram (`https://www.instagram.com/sukoonthecafeindia/`).
- **Still pending owner confirmation (never fabricated):** Street addresses, `E.164` phone numbers, daily opening hours (`Asia/Kolkata`), and confirmed branch amenities. Once populated in `src/data/outlets.ts`, `buildOutletJsonLd()` automatically emits `streetAddress`, `telephone`, and `openingHours`.

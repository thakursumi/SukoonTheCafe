# Social Media Integration Guide — Phase 12

## 1. Verified Official Account

- **Platform:** Instagram
- **Handle:** `@sukoonthecafeindia`
- **URL:** `https://www.instagram.com/sukoonthecafeindia/`
- **Centralized Source:** `src/data/brand.ts` (`BRAND.instagramUrl`, `BRAND.instagramHandle`) and `shared/seed.ts` (`settings.instagram`).

No other social accounts (Facebook, X, YouTube, LinkedIn, Threads) are verified, so none are linked or rendered.

## 2. Where Social Links Appear

| Surface | Component | Implementation |
| :--- | :--- | :--- |
| Global Footer | `src/components/layout/Footer.tsx` | `InstagramIcon` + `Instagram ↗` with accessible new-tab label |
| Mobile Nav Drawer | `src/components/layout/MobileNavDrawer.tsx` | `InstagramIcon` + `Instagram ↗` with accessible new-tab label |
| Homepage | `src/components/home/CommunitySection.tsx` | 4-photo authentic strip + `Follow on Instagram` button |
| Gallery | `src/pages/GalleryPage.tsx` | Espresso community band + `Follow on Instagram` button |
| Contact | `src/components/contact/ContactSections.tsx` | Quick-contact card, inline form link, and community band |
| Individual Outlet Pages | `src/pages/OutletDetailPage.tsx` | `Read reviews on Google Maps ↗` + `@sukoonthecafeindia ↗` |

All external links use `target="_blank" rel="noopener noreferrer"` and accessible screen-reader context for new tabs.

## 3. Zero-Fabrication & Performance Guardrails

- Zero fabricated Instagram posts, follower counts, likes, comments, or engagement stats.
- Zero heavy third-party social embed scripts, iframes, or tracking pixels loaded.
- `CommunitySection` uses the 4 **authentic** Sukoon café photographs (`counter`, `window-seating`, `coffee-wall`, `storefront`) and links out directly to Instagram rather than posing AI-generated visuals as Instagram posts.
- If a live authorized Instagram Basic Display / Graph API feed is requested later, it should be cached server-side behind a token-safe proxy with zero client-exposed secrets and an authentic static fallback.

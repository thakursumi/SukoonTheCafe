# Sukoon The Cafe — Multi-Outlet Discovery Architecture (Phase 10)

## 1. Route Structure
- `/locate-us/` → [LocateUsPage.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/pages/LocateUsPage.tsx) (`9,213 B` raw / **`3,370 B` gzip** lazy chunk)
- `/locate-us/:slug/` → [OutletDetailPage.tsx](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/pages/OutletDetailPage.tsx) (`5,336 B` raw / **`1,907 B` gzip** lazy chunk)
  - Active branch routes: `/locate-us/kanker/`, `/locate-us/raipur/`, `/locate-us/bhilai/`, `/locate-us/jagdalpur/`.
  - Unknown slugs render a branded recovery state linking back to `/locate-us/`.
  - Backward compatibility: `?city=raipur` query params on `/locate-us/` automatically pre-select and filter to the matching branch.

## 2. Synchronized Discovery & Single-Map Design
- **Centralized Registry:** [outlets.ts](file:///Users/sumitthakur/Documents/SukoonTheCafe/src/data/outlets.ts) holds all verified branch coordinates, CIDs, Google Maps URLs, Directions URLs, `Asia/Kolkata` timezone metadata, optional verified fields (`address`, `hoursText`, `schedule`, `phone`, `whatsapp`, `amenities`, `photos`), `mergeCmsOutlet()`, `haversineKm()`, `getOutletOpenStatus()`, and `buildOutletJsonLd()`.
- **Privacy-First Nearest Café:** Geolocation is **never** requested on load; clicking `"Find nearest café"` reveals a clear disclosure explaining coordinates stay strictly inside the browser (never stored/transmitted) before requesting `navigator.geolocation.getCurrentPosition`. Permission denied / unavailable errors fall back gracefully to manual city selection.
- **Single Lazy Map Embed:** Clicking any outlet card updates **one** lazy Google Maps `<iframe>` (`loading="lazy"`, keyed by slug) with a loading backdrop rather than mounting 4 iframes simultaneously. List and Directions links remain 100% functional even if maps fail or are blocked.
- **Cross-Page Integration:** Homepage (`OutletDiscovery.tsx`) and Our Story (`StorySections.tsx` `GrowingPresence`) now link directly to `/locate-us/:slug/`.

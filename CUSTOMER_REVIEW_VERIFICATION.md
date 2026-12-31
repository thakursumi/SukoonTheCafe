# Customer Review Verification & Architecture — Phase 12

## 1. Current Verification Status

- **Authentic, permission-granted reviews available:** **0**
- **Google Places / Review API integration:** **`not-configured`** (no API credentials or authorized feed exist in this repository)
- **Public testimonials displayed:** **None** (`TestimonialSection` returns `null` when `VERIFIED_REVIEWS` is empty)

## 2. Implemented Architecture

- **Data module:** `src/data/reviews.ts`
  - `CustomerReview` interface captures `id`, `reviewerName`, `content`, `rating` (`1–5`), `source` (`google | instagram | direct | other`), optional `sourceUrl`, `reviewDate` (ISO), `outletSlug` (`kanker | raipur | bhilai | jagdalpur | general`), `permissionGranted: boolean`, and `verified: boolean`.
  - `getPublishableReviews(outletSlug?)` strictly returns only entries with `verified === true && permissionGranted === true`.
- **UI component:** `src/components/trust/TestimonialSection.tsx`
  - Ready-to-publish editorial scroll-snap carousel (native CSS scroll-snap, zero extra carousel dependencies).
  - Accessible `aria-roledescription="carousel"`, prev/next controls, active dots, star readout + text `aria-label`, source link attribution, formatted month/year date, and branch link.
  - Zero generic avatars or AI-generated portraits.
  - Wired into `HomePage.tsx` and `OutletDetailPage.tsx` (`outletSlug={outlet.slug}`).

## 3. Google Review Fallback (No Scraping)

- Because no authorized Google Business Profile / Places API key is configured, the site does **not** scrape Google Maps or invent ratings/review counts.
- Every individual outlet page (`/locate-us/:slug/`) now links directly to its verified Google Maps listing with **`Read reviews on Google Maps ↗`** (`outlet.placeUrl`).

## 4. Requirements to Activate Reviews Later

1. Provide genuine reviews obtained through authorized channels (Google Business Profile export/API or written guest consent).
2. Confirm reviewer display name, exact verbatim quote, rating, date, outlet association, and publication permission.
3. For live Google Places API syncing, supply a billed/authorized Google Cloud API key (server-side proxy only), review caching TTL, and required Google attribution display.

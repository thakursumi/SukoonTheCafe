# Global Component Inventory — Phase 12

| Component | Path | Status | Notes |
| :--- | :--- | :--- | :--- |
| `SiteLayout` | `src/components/layout/SiteLayout.tsx` | Active | Skip link, sticky header, `<main>`, luxury footer |
| `Header` | `src/components/layout/Header.tsx` | Active | 3-column desktop nav, `Find a Café` CTA, hamburger trigger |
| `MobileNavDrawer` | `src/components/layout/MobileNavDrawer.tsx` | Updated | Native `<dialog>`, scroll lock, focus return, `InstagramIcon` + accessible label |
| `Footer` | `src/components/layout/Footer.tsx` | Rewritten | Espresso chapter, 3 nav groups, oversized `Sukoon` / `सुकून` wordmark, CSS steam, copyright, policy note, `Back to top` |
| `SocialIcons` | `src/components/ui/SocialIcons.tsx` | Created | Minimal hairline SVG icons: `InstagramIcon`, `ArrowUpIcon`, `MapPinIcon` |
| `TestimonialSection` | `src/components/trust/TestimonialSection.tsx` | Created | Ready-to-publish editorial carousel; renders `null` until verified reviews exist |
| `CommunitySection` | `src/components/home/CommunitySection.tsx` | Active | Authentic 4-photo strip + Instagram CTA (no fake metrics) |
| `ClosingCta` | `src/components/home/ClosingCta.tsx` | Active | Homepage closing conversion section (not duplicated unnecessarily across pages) |
| `BrandConfig` | `src/data/brand.ts` | Created | Single source for brand copy, routes, social handle, optional verified contact/policy URLs |
| `ReviewsData` | `src/data/reviews.ts` | Created | Typed review store (`VERIFIED_REVIEWS = []`), Google status `'not-configured'` |
| `OutletsData` | `src/data/outlets.ts` | Reused | Single source for Kanker, Raipur, Bhilai, Jagdalpur across locator, branch pages, contact, and footer |
| Floating Mobile Quick Bar | — | Omitted | Intentionally omitted to avoid obstructing mobile forms, sticky rails, and `320px` viewports |
| Newsletter Subscription | — | Omitted | Intentionally omitted because no approved email-marketing/unsubscribe backend exists |
| Cookie Consent Banner | — | Omitted | Intentionally omitted because no advertising cookies or third-party trackers are loaded |

# Sukoon The Cafe — Gallery Architecture (Phase 09)

**Route:** `/gallery/` (preserved)  
**Lazy Chunks:** `GalleryPage-D_A-uOFV.js` (`17,283 B` raw / **`4,993 B` gzip**) + `GalleryPage-CjUFkXLP.css` (`10,810 B` raw / **`2,693 B` gzip**) — **0 B** added to `/` homepage JS or core CSS!

---

## 1. Visual & Functional Flow (`GalleryPage.tsx`)

1. **Compact Editorial Hero (`surface-paper`):** `"Inside Sukoon"` / `"Small moments. Warm corners. A place to feel at ease."`, arched `window-seating.avif` preview, transparent count & provenance note (`4 authentic café photographs` + clearly labeled representative coffee/food/dessert visuals + editorial art; no fictional branch galleries).
2. **Sticky Category Filter Bar (`gal-filter-bar`):** Flush beneath the sticky header (`top: calc(var(--header) - 1px)`), scrollable on mobile with counts: `All (12)`, `Café Interiors (4)`, `Coffee & Beverages (3)`, `Food & Desserts (4)`, `Editorial Art (1)`. Syncs `?category=` query param for shareable URLs.
3. **Curated Asymmetrical Masonry (`gal-grid--editorial`):** 12-column CSS Grid on desktop (`4+8`, `4+4+4`, `4+4+4`, `4+4+4`, centered `12`-col panoramic watercolor finale — zero trailing gaps!), `2`-col on tablet (`≤1024px`), `1`-col on mobile (`≤720px`). Filtered views switch cleanly to a balanced `3`-col grid.
4. **Fullscreen Zoomable Swipe Lightbox (`GalleryLightbox.tsx`):** Native `<dialog>` (`showModal()`) with dark espresso backdrop, `Prev`/`Next`, `ArrowLeft`/`ArrowRight`, touch swipe (`≥48px` horizontal delta), zoom toggle (`1×`/`1.75×` via button, click, or `z` key), `01 / 12` `aria-live="polite"` counter, provenance pill, loading indicator, error fallback, `Escape` & backdrop close, body scroll lock, and focus restoration.
5. **Instagram Community Band (`surface-espresso`):** Clean verified link to `@sukoonthecafeindia` — zero fake posts/counts/widgets.
6. **Closing CTA (`surface-paper`):** `"Come find your little corner of Sukoon."` with `Find a Café ↗` (`/locate-us/`) and `Explore Menu` (`/menu/`).

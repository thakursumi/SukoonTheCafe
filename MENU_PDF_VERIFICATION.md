# Sukoon The Cafe — Menu PDF Cross-Check & Preservation Report (Phase 07)

**Source Inspected:** `public/media/full-menu.pdf` (`8,371,662 B`, 10 pages)  
**Method:** Native page-image + extracted-text reading of pages 1–10 via `read_file`.

---

## 1. Page-by-Page Audit Log

| PDF Page | Headings Verified | Notes & Visual Anomalies Caught |
| --- | --- | --- |
| **p.1** | Cover (`SUKOON THE CAFE`, `Specialty Coffee \| Italian \| Chinese`) | No prices/hours/address/GST footer on cover |
| **p.2** | `SANDWICHES` (6), `FRESH DOUGH PIZZA [HAND TOSSED]` (7 + `Cheese Burst 60`) | Clean alignment; `☆` appears on 5 items |
| **p.3** | `CHINESE` (5), `NOODLES` (4), `FRIED RICE` (3) | Spelling anomaly: `Shangai Fried Rice` → displayed cleanly as `Shanghai Fried Rice`, flagged in `ownerFlag` |
| **p.4** | `BURGER` (4), `WRAPS` (3), `FRIES` (3), `NACHOS` (2 + `Extra Salsa 50`) | Clean alignment |
| **p.5** | `GARLIC BREADS & TOAST` (4), `PASTA` (5), `MAGGIE` (5 + `Cheese 30`) | **Visual anomaly caught:** In `MAGGIE`, the printed price column shifts half a row downward (`100`, `120`, `150`, `160`, `170`). Mapped sequentially top-to-bottom (`Double Masala Maggie ₹100` → `Sukoon’s Ghar Jaisi Maggie ₹170`) and flagged for owner sign-off |
| **p.6** | `WAFFLES` (5), `BROWNIE , LAVA & TOAST` (6), `HOT CHOCOLATE` (3), `TIRAMISU` (2) | Clean alignment |
| **p.7** | `CLASSICS` (7 + 5 syrups `50`), `SPECIALS` (6), `AFFOGATO` (3) | `Espresso [30ml/60ml] 80/100` mapped to 2 size variants; spelling anomaly `Pistachio Affagato` → displayed as `Pistachio Affogato`, flagged |
| **p.8** | `COLD COFFEE` (7), `COLD BREW` (5), `MANUAL BREWS` (2) | Clean alignment |
| **p.9** | `ICED LATTE` (13), `FRAPPE` (5) | Clean alignment |
| **p.10** | `MATCHA` (8), `THICK SHAKES` (6), `ICED TEA` (2) | Clean alignment |

---

## 2. Preservation & Loading Verification

- Original `public/media/full-menu.pdf` is **preserved untouched** at `/media/full-menu.pdf`.
- Secondary actions provided on `/menu/`: `View Full PDF` (new tab), `Download PDF (8 MB)` (`download="sukoon-the-cafe-menu.pdf"`), and collapsed `<details>` `"Read embedded PDF preview here"`.
- **Pre-expand network verification:** `0` requests to `full-menu.pdf` on initial `/menu/` load (`20/20` HTTP `200`).
- **On-expand verification:** Clicking `"Read embedded PDF preview here"` mounted `<iframe>`, fetched `/media/full-menu.pdf` (`200`), and displayed the full `1 / 10` viewer cleanly.
- **Compression status:** Still `8.0 MB` (no Ghostscript/qpdf installed locally; owner compression or export `<1.5 MB` recommended in Phase 13).

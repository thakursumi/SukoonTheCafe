# Sukoon The Cafe — Owner Menu Verification Required (Phase 07)

Never invent or publish unconfirmed business claims. Please verify the following directly with Sukoon ownership before the next menu revision:

1. **Legacy Seed vs Official PDF Discrepancy (`ISS-021`):**
   - `Pesto pasta`, `Soups`, and `Mocktails` appear in the old homepage seed (`shared/seed.ts`) but are **NOT** present in the 10-page `full-menu.pdf`. Confirm whether they are discontinued, seasonal, or missing from the printed PDF.
2. **Page 5 `MAGGIE` Price Column Offset:**
   - The printed price column in `full-menu.pdf` p.5 sits slightly shifted downward. Confirm exact mapping: Double Masala Maggie `₹100`, Veg Maggie `₹120`, Peri Peri Maggie `₹150`, Punjabi Tadka Maggie `₹160`, Sukoon’s Ghar Jaisi Maggie `₹170`, Cheese add-on `+₹30`.
3. **Printed PDF Typos:**
   - `Shangai Fried Rice` (p.3) → displayed as `Shanghai Fried Rice`.
   - `Pistachio Affagato` (p.7) → displayed as `Pistachio Affogato`.
   - Confirm spelling preferences (`Maggie` vs `Maggi`, `Chilly` vs `Chilli`).
4. **Meaning of `☆` Star Icon (51 items):**
   - The PDF prints `☆` without a legend. Currently labeled honestly as `Starred in PDF` — confirm whether these represent House Favorites, Bestsellers, or Chef Recommendations.
5. **Tax Treatment & Uniform Outlet Pricing:**
   - Confirm whether PDF prices are GST-inclusive or exclusive, and whether **Kanker, Raipur, Bhilai, and Jagdalpur** share identical prices & availability.
6. **Dietary, Egg & Allergen Classifications:**
   - The PDF carries zero Veg/Non-Veg symbols or allergen warnings (e.g. egg in tiramisu/brownies/waffles, nuts in Nutella/hazelnut/Biscoff/pistachio, dairy/gluten). Confirm before enabling dietary filter chips.
7. **Compressed PDF Export:**
   - Export a web-optimized `<1.5 MB` version of `full-menu.pdf` (current file is `8.0 MB`) for fast table QR downloads on mobile data.

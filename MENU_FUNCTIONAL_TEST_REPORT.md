# Sukoon The Cafe — Menu Functional Test Report (Phase 07)

Tested live on `http://127.0.0.1:4184/menu/` in Chrome DevTools across desktop, tablet, and mobile viewports (`2026-12-30`).

| Test Case | Expected Behavior | Result |
| --- | --- | --- |
| Initial `/menu/` load | `Showing 131 of 131`, 27 categories, `0` PDF fetches pre-expand | **PASS** |
| Search `"pizza"` | `Showing 7 of 131`, `?q=pizza`, single `×` icon, auto-scrolls results into view | **PASS** |
| Clear search (`×`) | Restores `131 of 131`, clears `?q` | **PASS** |
| Search `"nonexistentdishxyz"` | `Showing 0 of 131`, `"No menu items matched"`, `Reset search & filters` restores `131` | **PASS** |
| Group filter `Desserts` | `Showing 13 of 131`, `?group=desserts` (`Waffles` 5 + `Brownie/Lava/Toast` 6 + `Tiramisu` 2) | **PASS** |
| `★ Starred` filter (`All`) | `Showing 51 of 131` (`?starred=1`) | **PASS** |
| Price `Under ₹150` + Sort `Low–High` | `Showing 20 of 131`: `Espresso ₹80 / ₹100` → `Double Masala Maggie ₹100` → `Choco Lava ₹100` | **PASS** |
| Outlet selector (`Raipur`) | Displays honest shared-menu confirmation banner | **PASS** |
| Category jump (`Matcha`) | Heading clears sticky rail cleanly AND `Matcha` pill remains solid dark espresso | **PASS** |
| Desktop `Espresso` modal (`1440×900`) | Fits entirely inside `900px` with zero inner scroll; shows `30ml/60ml`, 5 syrup add-ons, disclaimer, both CTAs; `Escape` closes & restores focus | **PASS** |
| Mobile `Classic Margherita Pizza` bottom sheet (`390×844`) | Renders bottom sheet cleanly, `Cheese Burst +₹60`, closes via `×` | **PASS** |
| Secondary PDF band | Pre-expand `0` PDF requests; expanding `<details>` loads `1 / 10` PDF viewer (`200`) | **PASS** |
| Homepage `/` regression check | Hero, nav, and homepage unaffected by `menu.css` | **PASS** |
| Console & form accessibility | `0` errors, `0` warnings, `0` DevTools `[issue]`s (`id`+`name` added on all 3 `<select>`s) | **PASS** |

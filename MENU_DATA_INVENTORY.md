# Sukoon The Cafe — Verified Menu Data Inventory (Phase 07)

Extracted directly via page-by-page visual **and** text inspection of all 10 pages of [full-menu.pdf](file:///Users/sumitthakur/Documents/SukoonTheCafe/public/media/full-menu.pdf) on 2026-12-30.

---

## 1. Verified Totals (`src/data/digitalMenu.ts`)

| Metric | Count |
| --- | --- |
| **Total Verified Items** | **`131`** (`0` duplicate IDs) |
| **Total Verified Categories** | **`27`** |
| **Beverages Group** | **`67` items** across `12` categories |
| **Food Group** | **`51` items** across `12` categories |
| **Desserts Group** | **`13` items** across `3` categories |
| **PDF-Starred Items (`☆`)** | **`51` items** |
| **Price Range** | **`₹80`** (`Espresso 30ml`) – **`₹350`** (`Biscoff Tiramisu`) |
| **Multi-Size Variants** | `1` (`Espresso`: `30 ml` ₹80 / `60 ml` ₹100) |
| **Category Add-On Listings** | `4` (`Cheese Burst +₹60`, `Extra Salsa +₹50`, `Cheese +₹30`, `5 Flavored Syrups +₹50`) |

---

## 2. Category Breakdown

### Beverages (12 categories, 67 items)
| Category ID | Label | PDF Heading | PDF Page | Items | Add-Ons |
| --- | --- | --- | --- | --- | --- |
| `classics` | Espresso Classics | `CLASSICS` | p.7 | 7 | Hazelnut/Caramel/Vanilla/Tiramisu/Irish syrup (+₹50) |
| `specials` | Coffee Specials | `SPECIALS` | p.7 | 6 | — |
| `iced-latte` | Iced Latte | `ICED LATTE` | p.9 | 13 | — |
| `cold-coffee` | Cold Coffee | `COLD COFFEE` | p.8 | 7 | — |
| `cold-brew` | Cold Brew | `COLD BREW` | p.8 | 5 | — |
| `manual-brews` | Manual Brews | `MANUAL BREWS` | p.8 | 2 | — |
| `frappe` | Frappe | `FRAPPE` | p.9 | 5 | — |
| `matcha` | Matcha | `MATCHA` | p.10 | 8 | — |
| `hot-chocolate` | Hot Chocolate | `HOT CHOCOLATE` | p.6 | 3 | — |
| `affogato` | Affogato | `AFFOGATO` | p.7 | 3 | — |
| `thick-shakes` | Thick Shakes | `THICK SHAKES` | p.10 | 6 | — |
| `iced-tea` | Iced Tea | `ICED TEA` | p.10 | 2 | — |

### Food (12 categories, 51 items)
| Category ID | Label | PDF Heading | PDF Page | Items | Add-Ons |
| --- | --- | --- | --- | --- | --- |
| `pizza` | Fresh Dough Pizza | `FRESH DOUGH PIZZA [HAND TOSSED]` | p.2 | 7 | Cheese Burst (+₹60) |
| `pasta` | Pasta | `PASTA` | p.5 | 5 | — |
| `sandwiches` | Sandwiches | `SANDWICHES` | p.2 | 6 | — |
| `garlic-breads` | Garlic Breads & Toast | `GARLIC BREADS & TOAST` | p.5 | 4 | — |
| `burgers` | Burger | `BURGER` | p.4 | 4 | — |
| `wraps` | Wraps | `WRAPS` | p.4 | 3 | — |
| `fries` | Fries | `FRIES` | p.4 | 3 | — |
| `nachos` | Nachos | `NACHOS` | p.4 | 2 | Extra Salsa (+₹50) |
| `chinese` | Chinese | `CHINESE` | p.3 | 5 | — |
| `noodles` | Noodles | `NOODLES` | p.3 | 4 | — |
| `fried-rice` | Fried Rice | `FRIED RICE` | p.3 | 3 | — |
| `maggie` | Maggie | `MAGGIE` | p.5 | 5 | Cheese (+₹30) |

### Desserts (3 categories, 13 items)
| Category ID | Label | PDF Heading | PDF Page | Items | Add-Ons |
| --- | --- | --- | --- | --- | --- |
| `waffles` | Waffles | `WAFFLES` | p.6 | 5 | — |
| `brownie-lava-toast` | Brownie, Lava & Toast | `BROWNIE , LAVA & TOAST` | p.6 | 6 | — |
| `tiramisu` | Tiramisu | `TIRAMISU` | p.6 | 2 | — |

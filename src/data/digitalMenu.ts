export type MenuGroup = 'beverages' | 'food' | 'desserts'
export type OutletFilterKey = 'common' | 'kanker' | 'raipur' | 'bhilai' | 'jagdalpur'

export interface MenuVariant {
  label: string
  priceInPaise: number
}

export interface MenuAddOn {
  name: string
  priceInPaise: number
}

export interface MenuVisual {
  avifSrcSet: string
  webpSrcSet: string
  fallback: string
  alt: string
  width: number
  height: number
  caption: string
}

export interface DigitalMenuCategory {
  id: string
  label: string
  pdfHeading: string
  group: MenuGroup
  pdfPage: number
  summary: string
  addOns?: readonly MenuAddOn[]
  visual?: MenuVisual
}

export interface DigitalMenuItem {
  id: string
  name: string
  categoryId: string
  group: MenuGroup
  priceInPaise: number
  variants?: readonly MenuVariant[]
  starred?: boolean
  verifiedNote?: string
  outletKeys?: readonly Exclude<OutletFilterKey, 'common'>[]
  ownerFlag?: string
}

export const MENU_GROUPS: readonly { key: 'all' | MenuGroup; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'beverages', label: 'Beverages' },
  { key: 'food', label: 'Food' },
  { key: 'desserts', label: 'Desserts' },
] as const

export const OUTLET_MENU_OPTIONS: readonly { key: OutletFilterKey; label: string }[] = [
  { key: 'common', label: 'All cafés (shared menu)' },
  { key: 'kanker', label: 'Kanker' },
  { key: 'raipur', label: 'Raipur' },
  { key: 'bhilai', label: 'Bhilai' },
  { key: 'jagdalpur', label: 'Jagdalpur' },
] as const

const VISUALS: Record<'latte' | 'icedLatte' | 'pizza' | 'pasta' | 'waffle' | 'brownie' | 'beans', MenuVisual> = {
  latte: {
    avifSrcSet: '/media/hero-cup-mobile-540.avif 540w, /media/hero-cup-mobile-756.avif 756w',
    webpSrcSet: '/media/hero-cup-mobile-540.webp 540w, /media/hero-cup-mobile-756.webp 756w',
    fallback: '/media/hero-cup-mobile-756.webp',
    alt: 'Representative studio visual of a speckled ceramic latte cup with rosetta microfoam',
    width: 756,
    height: 756,
    caption: 'Representative beverage visual',
  },
  icedLatte: {
    avifSrcSet: '/media/iced-latte-480.avif 480w, /media/iced-latte-760.avif 760w',
    webpSrcSet: '/media/iced-latte-480.webp 480w, /media/iced-latte-760.webp 760w',
    fallback: '/media/iced-latte-760.webp',
    alt: 'Representative studio visual of a ribbed glass iced latte with golden espresso swirls',
    width: 760,
    height: 950,
    caption: 'Representative beverage visual',
  },
  pizza: {
    avifSrcSet: '/media/food/margherita-pizza-480.avif 480w, /media/food/margherita-pizza-760.avif 760w',
    webpSrcSet: '/media/food/margherita-pizza-480.webp 480w, /media/food/margherita-pizza-760.webp 760w',
    fallback: '/media/food/margherita-pizza-760.webp',
    alt: 'Representative studio visual of thin-crust Margherita pizza with fresh basil on wood board',
    width: 760,
    height: 950,
    caption: 'Representative kitchen visual',
  },
  pasta: {
    avifSrcSet: '/media/food/creamy-pasta-480.avif 480w, /media/food/creamy-pasta-760.avif 760w',
    webpSrcSet: '/media/food/creamy-pasta-480.webp 480w, /media/food/creamy-pasta-760.webp 760w',
    fallback: '/media/food/creamy-pasta-760.webp',
    alt: 'Representative studio visual of creamy herb pasta in a speckled stoneware bowl',
    width: 760,
    height: 950,
    caption: 'Representative kitchen visual',
  },
  waffle: {
    avifSrcSet: '/media/desserts/belgian-waffle-480.avif 480w, /media/desserts/belgian-waffle-760.avif 760w',
    webpSrcSet: '/media/desserts/belgian-waffle-480.webp 480w, /media/desserts/belgian-waffle-760.webp 760w',
    fallback: '/media/desserts/belgian-waffle-760.webp',
    alt: 'Representative studio visual of crisp golden Belgian waffle drizzled with dark chocolate',
    width: 760,
    height: 950,
    caption: 'Representative dessert visual',
  },
  brownie: {
    avifSrcSet: '/media/desserts/brownie-sundae-480.avif 480w, /media/desserts/brownie-sundae-760.avif 760w',
    webpSrcSet: '/media/desserts/brownie-sundae-480.webp 480w, /media/desserts/brownie-sundae-760.webp 760w',
    fallback: '/media/desserts/brownie-sundae-760.webp',
    alt: 'Representative studio visual of dark chocolate brownie topped with vanilla bean ice cream',
    width: 760,
    height: 950,
    caption: 'Representative dessert visual',
  },
  beans: {
    avifSrcSet: '/media/coffee/roasted-beans-480.avif 480w, /media/coffee/roasted-beans-760.avif 760w',
    webpSrcSet: '/media/coffee/roasted-beans-480.webp 480w, /media/coffee/roasted-beans-760.webp 760w',
    fallback: '/media/coffee/roasted-beans-760.webp',
    alt: 'Representative studio visual of whole roasted coffee beans on beige linen',
    width: 760,
    height: 950,
    caption: 'Representative coffee visual',
  },
}

export const MENU_CATEGORIES: readonly DigitalMenuCategory[] = [
  // Beverages (12 categories, PDF pages 6-10)
  {
    id: 'classics',
    label: 'Espresso Classics',
    pdfHeading: 'CLASSICS',
    group: 'beverages',
    pdfPage: 7,
    summary: 'Core hot espresso pours — single/double shots, lattes, cappuccino, mocha, and flat white.',
    addOns: [
      { name: 'Hazelnut syrup', priceInPaise: 5000 },
      { name: 'Caramel syrup', priceInPaise: 5000 },
      { name: 'Vanilla syrup', priceInPaise: 5000 },
      { name: 'Tiramisu syrup', priceInPaise: 5000 },
      { name: 'Irish syrup', priceInPaise: 5000 },
    ],
    visual: VISUALS.latte,
  },
  {
    id: 'specials',
    label: 'Coffee Specials',
    pdfHeading: 'SPECIALS',
    group: 'beverages',
    pdfPage: 7,
    summary: 'House signature espresso creations including Spanish Latte, Matcha Latte, and tonic pours.',
  },
  {
    id: 'iced-latte',
    label: 'Iced Latte',
    pdfHeading: 'ICED LATTE',
    group: 'beverages',
    pdfPage: 9,
    summary: 'Chilled espresso layered over milk across classic, nutty, fruity, Vietnamese, and dessert flavours.',
    visual: VISUALS.icedLatte,
  },
  {
    id: 'cold-coffee',
    label: 'Cold Coffee',
    pdfHeading: 'COLD COFFEE',
    group: 'beverages',
    pdfPage: 8,
    summary: 'Creamy blended café cold coffees from signature classic to Nutella and Irish.',
  },
  {
    id: 'cold-brew',
    label: 'Cold Brew',
    pdfHeading: 'COLD BREW',
    group: 'beverages',
    pdfPage: 8,
    summary: 'Smooth cold brew served classic or paired with cranberry, orange, pineapple, or coconut.',
  },
  {
    id: 'manual-brews',
    label: 'Manual Brews',
    pdfHeading: 'MANUAL BREWS',
    group: 'beverages',
    pdfPage: 8,
    summary: 'Slow-brewed V60 Pour Over and French Press preparations.',
    visual: VISUALS.beans,
  },
  {
    id: 'frappe',
    label: 'Frappe',
    pdfHeading: 'FRAPPE',
    group: 'beverages',
    pdfPage: 9,
    summary: 'Thick blended coffee frappes including mocha, brownie, tiramisu, and Oreo.',
  },
  {
    id: 'matcha',
    label: 'Matcha',
    pdfHeading: 'MATCHA',
    group: 'beverages',
    pdfPage: 10,
    summary: 'Classic, fruit-infused, floral, and cloud-topped matcha beverages.',
  },
  {
    id: 'hot-chocolate',
    label: 'Hot Chocolate',
    pdfHeading: 'HOT CHOCOLATE',
    group: 'beverages',
    pdfPage: 6,
    summary: 'Warm rich drinking chocolate served classic, with Nutella, or paired with brownie.',
  },
  {
    id: 'affogato',
    label: 'Affogato',
    pdfHeading: 'AFFOGATO',
    group: 'beverages',
    pdfPage: 7,
    summary: 'Classic, Nutella, and pistachio affogato pours.',
  },
  {
    id: 'thick-shakes',
    label: 'Thick Shakes',
    pdfHeading: 'THICK SHAKES',
    group: 'beverages',
    pdfPage: 10,
    summary: 'Indulgent chocolate, cookie, brownie, and Biscoff thick shakes.',
  },
  {
    id: 'iced-tea',
    label: 'Iced Tea',
    pdfHeading: 'ICED TEA',
    group: 'beverages',
    pdfPage: 10,
    summary: 'Chilled peach and lemon iced tea.',
  },

  // Food (12 categories, PDF pages 2-5)
  {
    id: 'pizza',
    label: 'Fresh Dough Pizza',
    pdfHeading: 'FRESH DOUGH PIZZA [HAND TOSSED]',
    group: 'food',
    pdfPage: 2,
    summary: 'Hand-tossed pizzas from Classic Margherita to Paneer Tandoori and Peri Peri Paneer.',
    addOns: [{ name: 'Cheese Burst', priceInPaise: 6000 }],
    visual: VISUALS.pizza,
  },
  {
    id: 'pasta',
    label: 'Pasta',
    pdfHeading: 'PASTA',
    group: 'food',
    pdfPage: 5,
    summary: 'Alfredo, Arrabiata, Italian Pink Sauce, Alfredo Spaghetti, and Aglio E Olio.',
    visual: VISUALS.pasta,
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    pdfHeading: 'SANDWICHES',
    group: 'food',
    pdfPage: 2,
    summary: 'Toasted café sandwiches from Cheese Corn to Sukoon’s Ghar Jaisa Sandwich.',
  },
  {
    id: 'garlic-breads',
    label: 'Garlic Breads & Toast',
    pdfHeading: 'GARLIC BREADS & TOAST',
    group: 'food',
    pdfPage: 5,
    summary: 'Cheese garlic bread sticks, butter paneer sticks, chilly toast, and mushroom toast.',
  },
  {
    id: 'burgers',
    label: 'Burger',
    pdfHeading: 'BURGER',
    group: 'food',
    pdfPage: 4,
    summary: 'Veg cheese, tandoori, cheese paneer patty, and Veg Maharaja burgers.',
  },
  {
    id: 'wraps',
    label: 'Wraps',
    pdfHeading: 'WRAPS',
    group: 'food',
    pdfPage: 4,
    summary: 'Corn N Cheese, Cheese Paneer Melt, and Paneer Chilly wraps.',
  },
  {
    id: 'fries',
    label: 'Fries',
    pdfHeading: 'FRIES',
    group: 'food',
    pdfPage: 4,
    summary: 'Salted, peri peri, and cheesy peri peri fries.',
  },
  {
    id: 'nachos',
    label: 'Nachos',
    pdfHeading: 'NACHOS',
    group: 'food',
    pdfPage: 4,
    summary: 'Cheesy and loaded nachos.',
    addOns: [{ name: 'Extra Salsa', priceInPaise: 5000 }],
  },
  {
    id: 'chinese',
    label: 'Chinese',
    pdfHeading: 'CHINESE',
    group: 'food',
    pdfPage: 3,
    summary: 'Crispy Corn, Chilly Potato, Manchurian, Paneer Chilly, and Mushroom 65.',
  },
  {
    id: 'noodles',
    label: 'Noodles',
    pdfHeading: 'NOODLES',
    group: 'food',
    pdfPage: 3,
    summary: 'Hakka, chilly garlic, burnt garlic noodles, and Kolkata Street Chowmein.',
  },
  {
    id: 'fried-rice',
    label: 'Fried Rice',
    pdfHeading: 'FRIED RICE',
    group: 'food',
    pdfPage: 3,
    summary: 'Schezwan, Shanghai, and Paneer Manchurian fried rice.',
  },
  {
    id: 'maggie',
    label: 'Maggie',
    pdfHeading: 'MAGGIE',
    group: 'food',
    pdfPage: 5,
    summary: 'Comforting café Maggie bowls from Double Masala to Sukoon’s Ghar Jaisi Maggie.',
    addOns: [{ name: 'Cheese', priceInPaise: 3000 }],
  },

  // Desserts (3 categories, PDF page 6)
  {
    id: 'waffles',
    label: 'Waffles',
    pdfHeading: 'WAFFLES',
    group: 'desserts',
    pdfPage: 6,
    summary: 'Warm waffles topped with Kitkat, Nutella, Belgian chocolate, brownie, or Biscoff.',
    visual: VISUALS.waffle,
  },
  {
    id: 'brownie-lava-toast',
    label: 'Brownie, Lava & Toast',
    pdfHeading: 'BROWNIE , LAVA & TOAST',
    group: 'desserts',
    pdfPage: 6,
    summary: 'Fudge brownies, choco lava cakes, Nutella toast, and Ferrero Rocher toast.',
    visual: VISUALS.brownie,
  },
  {
    id: 'tiramisu',
    label: 'Tiramisu',
    pdfHeading: 'TIRAMISU',
    group: 'desserts',
    pdfPage: 6,
    summary: 'Classic and Biscoff tiramisu.',
  },
] as const

const p = (rupees: number) => rupees * 100

type SeedTuple = [
  id: string,
  name: string,
  rupees: number,
  starred?: boolean,
  extra?: Pick<DigitalMenuItem, 'variants' | 'verifiedNote' | 'ownerFlag'>,
]

function makeCategoryItems(
  categoryId: string,
  group: MenuGroup,
  rows: readonly SeedTuple[],
): DigitalMenuItem[] {
  return rows.map(([id, name, rupees, starred, extra]) => ({
    id,
    name,
    categoryId,
    group,
    priceInPaise: p(rupees),
    starred: Boolean(starred),
    ...extra,
  }))
}

export const DIGITAL_MENU_ITEMS: readonly DigitalMenuItem[] = [
  // Espresso Classics (7)
  ...makeCategoryItems('classics', 'beverages', [
    [
      'espresso',
      'Espresso',
      80,
      false,
      {
        variants: [
          { label: '30 ml', priceInPaise: p(80) },
          { label: '60 ml', priceInPaise: p(100) },
        ],
        verifiedNote: 'Listed as Espresso [30ml/60ml] at ₹80 / ₹100 in the official menu PDF.',
      },
    ],
    ['cafe-latte', 'Cafe Latte', 110],
    ['americano', 'Americano', 110, true],
    ['cappuccino', 'Cappuccino', 130, true],
    ['cafe-mocha', 'Cafe Mocha', 150],
    ['macchiato', 'Macchiato', 150],
    ['flat-white', 'Flat White', 160],
  ]),

  // Coffee Specials (6)
  ...makeCategoryItems('specials', 'beverages', [
    ['spanish-latte', 'Spanish Latte', 190, true],
    ['matcha-latte', 'Matcha Latte', 180, true],
    ['aerocano', 'Aerocano', 150],
    ['coconut-aerocano', 'Coconut Aerocano', 200, true],
    ['espresso-cola', 'Espresso Cola', 190],
    ['honey-lime-tonic-espresso', 'Honey Lime Tonic Espresso', 210],
  ]),

  // Iced Latte (13)
  ...makeCategoryItems('iced-latte', 'beverages', [
    ['classic-iced-latte', 'Classic Iced Latte', 160],
    ['hazelnut-iced-latte', 'Hazelnut Iced Latte', 180, true],
    ['nutella-iced-latte', 'Nutella Iced Latte', 200],
    ['caramel-iced-latte', 'Caramel Iced Latte', 190],
    ['vanilla-iced-latte', 'Vanilla Iced Latte', 180],
    ['mango-iced-latte', 'Mango Iced Latte', 200],
    ['ca-phe-sua-da', 'Ca Phe Sua Da (Vietnamese)', 200],
    ['rose-vanilla-iced-latte', 'Rose Vanilla Iced Latte', 220],
    ['tiramisu-cheesecake-iced-latte', 'Tiramisu Cheesecake Iced Latte', 250, true],
    ['rose-cheesecake-iced-latte', 'Rose Cheesecake Iced Latte', 250],
    ['sukoon-special-tiramisu-iced-latte', 'Sukoon’s Special Tiramisu Iced Latte', 250, true],
    ['caramel-popcorn-iced-latte', 'Caramel Popcorn Iced Latte', 250],
    ['oreo-iced-latte', 'Oreo Iced Latte', 250],
  ]),

  // Cold Coffee (7)
  ...makeCategoryItems('cold-coffee', 'beverages', [
    ['signature-cold-coffee', 'Signature Cold Coffee', 120, true],
    ['cold-coffee-ice-cream', 'Cold Coffee With Ice Cream', 140],
    ['hazelnut-cold-coffee', 'Hazelnut Cold Coffee', 150],
    ['mocha-cold-coffee', 'Mocha Cold Coffee', 160],
    ['caramel-cold-coffee', 'Caramel Cold Coffee', 150],
    ['nutella-cold-coffee', 'Nutella Cold Coffee', 190, true],
    ['irish-cold-coffee', 'Irish Cold Coffee', 180],
  ]),

  // Cold Brew (5)
  ...makeCategoryItems('cold-brew', 'beverages', [
    ['cold-brew-classic', 'Cold Brew Classic', 150],
    ['cranberry-cold-brew', 'Cranberry Cold Brew', 200, true],
    ['orange-cold-brew', 'Orange Cold Brew', 200],
    ['pineapple-cold-brew', 'Pineapple Cold Brew', 200],
    ['coconut-cold-brew', 'Coconut Cold Brew', 200, true],
  ]),

  // Manual Brews (2)
  ...makeCategoryItems('manual-brews', 'beverages', [
    ['v60-pour-over', 'V60 Pour Over', 230, true],
    ['french-press', 'French Press', 150],
  ]),

  // Frappe (5)
  ...makeCategoryItems('frappe', 'beverages', [
    ['hazelnut-mocha-frappe', 'Hazelnut Mocha Frappe', 180],
    ['brownie-mocha-frappe', 'Brownie Mocha Frappe', 200, true],
    ['double-caffeinated-frappe', 'Double Caffeinated Frappe', 200],
    ['tiramisu-frappe', 'Tiramisu Frappe', 200, true],
    ['oreo-frappe', 'Oreo Frappe', 200],
  ]),

  // Matcha (8)
  ...makeCategoryItems('matcha', 'beverages', [
    ['classic-matcha', 'Classic Matcha', 190],
    ['strawberry-matcha', 'Strawberry Matcha', 220, true],
    ['mango-matcha', 'Mango Matcha', 220, true],
    ['rose-matcha', 'Rose Matcha', 240],
    ['passion-fruit-matcha', 'Passion Fruit Matcha', 240],
    ['watermelon-matcha', 'Watermelon Matcha', 250],
    ['blueberry-cloud-matcha', 'Blueberry Cloud Matcha', 250],
    ['hazelnut-cloud-matcha', 'Hazelnut Cloud Matcha', 250, true],
  ]),

  // Hot Chocolate (3)
  ...makeCategoryItems('hot-chocolate', 'beverages', [
    ['sukoon-hot-chocolate', 'Sukoon’s Hot Chocolate', 140],
    ['nutella-hot-chocolate', 'Nutella Hot Chocolate', 160, true],
    ['hot-chocolate-brownie', 'Hot Chocolate with Brownie', 180],
  ]),

  // Affogato (3)
  ...makeCategoryItems('affogato', 'beverages', [
    ['classic-affogato', 'Classic Affogato', 160],
    ['nutella-affogato', 'Nutella Affogato', 190, true],
    ['pistachio-affogato', 'Pistachio Affogato', 210, false, { ownerFlag: 'Spelled "Pistachio Affagato" in PDF page 7.' }],
  ]),

  // Thick Shakes (6)
  ...makeCategoryItems('thick-shakes', 'beverages', [
    ['oreo-blast-shake', 'Oreo Blast Shake', 160],
    ['kitkat-crunch-shake', 'Kitkat Crunch Shake', 160],
    ['nutella-brownie-shake', 'Nutella Brownie Shake', 200, true],
    ['dark-desire-shake', 'Dark Desire Shake', 180],
    ['lotus-biscoff-shake', 'Lotus Biscoff Shake', 200, true],
    ['cadbury-overloaded-shake', 'Cadbury Overloaded Shake', 200],
  ]),

  // Iced Tea (2)
  ...makeCategoryItems('iced-tea', 'beverages', [
    ['peach-iced-tea', 'Peach Iced Tea', 150, true],
    ['lemon-iced-tea', 'Lemon Iced Tea', 150],
  ]),

  // Pizza (7)
  ...makeCategoryItems('pizza', 'food', [
    ['classic-margherita-pizza', 'Classic Margherita Pizza', 180],
    ['double-cheese-margherita', 'Double Cheese Margherita', 200, true],
    ['farm-fresh-pizza', 'Farm Fresh Pizza', 220, true],
    ['golden-corn-pizza', 'Golden Corn Pizza', 200],
    ['spicy-mushroom-pizza', 'Spicy Mushroom Pizza', 240, true],
    ['paneer-tandoori-pizza', 'Paneer Tandoori Pizza', 260],
    ['peri-peri-paneer-pizza', 'Peri Peri Paneer Pizza', 270, true],
  ]),

  // Pasta (5)
  ...makeCategoryItems('pasta', 'food', [
    ['alfredo-white-sauce-pasta', 'Alfredo White Sauce Pasta', 190],
    ['arrabiata-red-pasta', 'Arrabiata Red Pasta', 190],
    ['italian-pink-sauce-pasta', 'Italian Pink Sauce Pasta', 200, true],
    ['alfredo-spaghetti', 'Alfredo Spaghetti', 200],
    ['aglio-e-olio-spaghetti', 'Aglio E Olio Spaghetti', 220, true],
  ]),

  // Sandwiches (6)
  ...makeCategoryItems('sandwiches', 'food', [
    ['cheese-corn-sandwich', 'Cheese Corn Sandwich', 120],
    ['veg-sandwich', 'Veg Sandwich', 120],
    ['peri-peri-sandwich', 'Peri Peri Sandwich', 140, true],
    ['fiery-paneer-sandwich', 'Fiery Paneer Sandwich', 150],
    ['mexican-sandwich', 'Mexican Sandwich', 150],
    ['sukoon-ghar-jaisa-sandwich', 'Sukoon’s Ghar Jaisa Sandwich', 160, true],
  ]),

  // Garlic Breads & Toast (4)
  ...makeCategoryItems('garlic-breads', 'food', [
    ['cheese-garlic-bread-sticks', 'Cheese Garlic Bread Sticks', 160],
    ['butter-paneer-bread-sticks', 'Butter Paneer Bread Sticks', 190, true],
    ['cheese-chilly-toast', 'Cheese Chilly Toast', 220],
    ['creamy-mushroom-toast', 'Creamy Mushroom Toast', 240, true],
  ]),

  // Burgers (4)
  ...makeCategoryItems('burgers', 'food', [
    ['veg-cheese-burger', 'Veg Cheese Burger', 140],
    ['tandoori-burger', 'Tandoori Burger', 150, true],
    ['cheese-paneer-patty-burger', 'Cheese Paneer Patty Burger', 170],
    ['veg-maharaja-burger', 'Veg Maharaja Burger', 190],
  ]),

  // Wraps (3)
  ...makeCategoryItems('wraps', 'food', [
    ['corn-n-cheese-wrap', 'Corn N Cheese Wrap', 130],
    ['cheese-paneer-melt-wrap', 'Cheese Paneer Melt Wrap', 150, true],
    ['paneer-chilly-wrap', 'Paneer Chilly Wrap', 170],
  ]),

  // Fries (3)
  ...makeCategoryItems('fries', 'food', [
    ['salted-fries', 'Salted Fries', 120],
    ['peri-peri-fries', 'Peri Peri Fries', 140, true],
    ['cheesy-peri-peri-fries', 'Cheesy Peri Peri Fries', 160],
  ]),

  // Nachos (2)
  ...makeCategoryItems('nachos', 'food', [
    ['cheesy-nachos', 'Cheesy Nachos', 180],
    ['loaded-nachos', 'Loaded Nachos', 200, true],
  ]),

  // Chinese (5)
  ...makeCategoryItems('chinese', 'food', [
    ['crispy-corn', 'Crispy Corn', 150],
    ['chilly-potato', 'Chilly Potato', 170],
    ['manchurian', 'Manchurian', 170],
    ['paneer-chilly', 'Paneer Chilly', 230, true],
    ['mushroom-65', 'Mushroom 65', 250],
  ]),

  // Noodles (4)
  ...makeCategoryItems('noodles', 'food', [
    ['veg-hakka-noodles', 'Veg Hakka Noodles', 160],
    ['chilly-garlic-noodles', 'Chilly Garlic Noodles', 180],
    ['burnt-garlic-noodles', 'Burnt Garlic Noodles', 190, true],
    ['kolkata-street-chowmein', 'Kolkata Street Chowmein', 200, true],
  ]),

  // Fried Rice (3)
  ...makeCategoryItems('fried-rice', 'food', [
    ['schezwan-fried-rice', 'Schezwan Fried Rice', 140],
    ['shanghai-fried-rice', 'Shanghai Fried Rice', 160, true, { ownerFlag: 'Spelled "Shangai Fried Rice" in PDF page 3.' }],
    ['paneer-manchurian-rice', 'Paneer Manchurian Rice', 200],
  ]),

  // Maggie (5) — carefully verified visually from PDF page 5 due to vertical offset of prices
  ...makeCategoryItems('maggie', 'food', [
    ['double-masala-maggie', 'Double Masala Maggie', 100, false, { ownerFlag: 'PDF page 5 price column shifts downward — confirm ₹100.' }],
    ['veg-maggie', 'Veg Maggie', 120, false, { ownerFlag: 'Confirm ₹120 on PDF page 5.' }],
    ['peri-peri-maggie', 'Peri Peri Maggie', 150, false, { ownerFlag: 'Confirm ₹150 on PDF page 5.' }],
    ['punjabi-tadka-maggie', 'Punjabi Tadka Maggie', 160, false, { ownerFlag: 'Confirm ₹160 on PDF page 5.' }],
    ['sukoon-ghar-jaisi-maggie', 'Sukoon’s Ghar Jaisi Maggie', 170, true, { ownerFlag: 'Confirm ₹170 on PDF page 5.' }],
  ]),

  // Waffles (5)
  ...makeCategoryItems('waffles', 'desserts', [
    ['kitkat-waffle', 'Kitkat Waffle', 170],
    ['nutella-waffle', 'Nutella Waffle', 180, true],
    ['belgian-chocolate-waffle', 'Belgian Chocolate Waffle', 200, true],
    ['brownie-nutella-waffle', 'Brownie Nutella Waffle', 200],
    ['lotus-biscoff-waffle', 'Lotus Biscoff Waffle', 220, true],
  ]),

  // Brownie, Lava & Toast (6)
  ...makeCategoryItems('brownie-lava-toast', 'desserts', [
    ['fudge-brownie', 'Fudge Brownie', 120],
    ['brownie-with-ice-cream', 'Brownie with Ice cream', 150, true],
    ['choco-lava', 'Choco Lava', 100, true],
    ['choco-lava-with-ice-cream', 'Choco Lava with Ice Cream', 140],
    ['nutella-toast', 'Nutella Toast', 190, true],
    ['ferrero-rocher-toast', 'Ferrero Rocher Toast', 220, true],
  ]),

  // Tiramisu (2)
  ...makeCategoryItems('tiramisu', 'desserts', [
    ['classic-tiramisu', 'Classic Tiramisu', 280, true],
    ['biscoff-tiramisu', 'Biscoff Tiramisu', 350, true],
  ]),
]

const CATEGORY_MAP = new Map<string, DigitalMenuCategory>(MENU_CATEGORIES.map(c => [c.id, c]))

export function getCategoryById(id: string): DigitalMenuCategory | undefined {
  return CATEGORY_MAP.get(id)
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatINR(priceInPaise: number): string {
  return inrFormatter.format(priceInPaise / 100)
}

export function formatItemPrice(item: DigitalMenuItem): string {
  if (item.variants && item.variants.length > 1) {
    const sorted = [...item.variants].sort((a, b) => a.priceInPaise - b.priceInPaise)
    return `${formatINR(sorted[0].priceInPaise)} / ${formatINR(sorted[sorted.length - 1].priceInPaise)}`
  }
  return formatINR(item.priceInPaise)
}

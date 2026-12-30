// This file is the single source of truth for site content today.
// It's structured to mirror what a database query would return, so
// swapping in Postgres/Supabase later means changing the fetch layer,
// not the shape every component already expects.

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  subcategories: string[];
};

export type Product = {
  id: string;
  name: string;
  price: number;
  mrp: number;
  categorySlug: string;
  subcategory: string;
  image: string;
  exclusive?: boolean;
  /** Overrides the category's sizes. Use [] for a product with no sizes. */
  sizes?: string[];
  /**
   * Set to true once the photo, price, MRP and sizes are the real ones and the
   * product can be shipped. Until then the live site shows "Coming soon".
   */
  forSale?: boolean;
};

export const categories: Category[] = [
  {
    slug: "clothing",
    name: "Clothing",
    tagline: "Fits that don't fake the price tag",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop",
    subcategories: [
      "Shirts",
      "T-Shirts",
      "Polos",
      "Henleys",
      "Waffle Shirts",
      "Hoodies",
      "Sweatshirts",
      "Jackets",
      "Jeans",
      "Cargo Pants",
      "Trousers",
      "Joggers",
      "Gym Lowers",
      "Shorts",
      "Co-ord Sets",
      "Kurtas",
    ],
  },
  {
    slug: "footwear",
    name: "Footwear",
    tagline: "Soles worth the scroll",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop",
    subcategories: [
      "Sneakers",
      "Casual Shoes",
      "Formal Shoes",
      "Sandals",
      "Flip-Flops",
      "Sports Shoes",
      "Boots",
      "Slides",
      "Ethnic Footwear",
    ],
  },
  {
    slug: "fragrance",
    name: "Fragrance",
    tagline: "Smells expensive. Isn't.",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
    subcategories: [
      "EDP / EDT",
      "Deodorants",
      "Attars",
      "Gift Sets",
      "Travel Minis",
      "Body Mists",
      "Aftershave",
    ],
  },
  {
    slug: "accessories",
    name: "Accessories",
    tagline: "The finishing touch, minus the markup",
    image:
      "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?q=80&w=800&auto=format&fit=crop",
    subcategories: [
      "Wallets",
      "Belts",
      "Sunglasses",
      "Watches",
      "Caps & Hats",
      "Backpacks",
      "Crossbody Bags",
      "Chains & Bracelets",
      "Rings",
      "Phone Cases",
      "Socks",
    ],
  },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Oversized Cotton Tee — Washed Black",
    price: 449,
    mrp: 999,
    categorySlug: "clothing",
    subcategory: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p5",
    name: "Relaxed Fit Cargo Pants",
    price: 899,
    mrp: 1799,
    categorySlug: "clothing",
    subcategory: "Cargo Pants",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p7",
    name: "Full Sleeve Checked Shirt",
    price: 599,
    mrp: 1299,
    categorySlug: "clothing",
    subcategory: "Shirts",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p8",
    name: "Waffle Knit Henley",
    price: 549,
    mrp: 1099,
    categorySlug: "clothing",
    subcategory: "Henleys",
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p9",
    name: "Fleece Pullover Hoodie",
    price: 799,
    mrp: 1699,
    categorySlug: "clothing",
    subcategory: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p10",
    name: "Slim Fit Stretch Jeans",
    price: 999,
    mrp: 2199,
    categorySlug: "clothing",
    subcategory: "Jeans",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p11",
    name: "Track Joggers — Charcoal",
    price: 649,
    mrp: 1399,
    categorySlug: "clothing",
    subcategory: "Joggers",
    image:
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p19",
    name: "Ribbed Waffle Polo",
    price: 599,
    mrp: 1199,
    categorySlug: "clothing",
    subcategory: "Polos",
    image:
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p20",
    name: "Denim Trucker Jacket",
    price: 1299,
    mrp: 2599,
    categorySlug: "clothing",
    subcategory: "Jackets",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p21",
    name: "Dry-Fit Gym Lowers",
    price: 499,
    mrp: 999,
    categorySlug: "clothing",
    subcategory: "Gym Lowers",
    image:
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p2",
    name: "Chunky Retro Sneakers",
    price: 1299,
    mrp: 2999,
    categorySlug: "footwear",
    subcategory: "Sneakers",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p12",
    name: "Everyday Canvas Casuals",
    price: 799,
    mrp: 1599,
    categorySlug: "footwear",
    subcategory: "Casual Shoes",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p13",
    name: "Formal Leather Loafers",
    price: 1499,
    mrp: 2799,
    categorySlug: "footwear",
    subcategory: "Formal Shoes",
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p14",
    name: "Lightweight Running Shoes",
    price: 1099,
    mrp: 2299,
    categorySlug: "footwear",
    subcategory: "Sports Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p22",
    name: "Chelsea Boots — Tan",
    price: 1699,
    mrp: 3299,
    categorySlug: "footwear",
    subcategory: "Boots",
    image:
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p23",
    name: "Comfort Slides",
    price: 399,
    mrp: 799,
    categorySlug: "footwear",
    subcategory: "Slides",
    image:
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p3",
    name: "Wood & Amber EDP, 100ml",
    price: 699,
    mrp: 1495,
    categorySlug: "fragrance",
    subcategory: "EDP / EDT",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p15",
    name: "Citrus Fresh Deo, 150ml",
    price: 199,
    mrp: 399,
    categorySlug: "fragrance",
    subcategory: "Deodorants",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p16",
    name: "3-in-1 Fragrance Gift Set",
    price: 899,
    mrp: 1999,
    categorySlug: "fragrance",
    subcategory: "Gift Sets",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p24",
    name: "Travel Mini Perfume Trio",
    price: 349,
    mrp: 699,
    categorySlug: "fragrance",
    subcategory: "Travel Minis",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p4",
    name: "Minimal Leather Wallet",
    price: 349,
    mrp: 799,
    categorySlug: "accessories",
    subcategory: "Wallets",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p6",
    name: "Aviator Sunglasses — UV400",
    price: 299,
    mrp: 899,
    categorySlug: "accessories",
    subcategory: "Sunglasses",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p17",
    name: "Reversible Formal Belt",
    price: 399,
    mrp: 899,
    categorySlug: "accessories",
    subcategory: "Belts",
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p18",
    name: "Minimalist Analog Watch",
    price: 899,
    mrp: 2199,
    categorySlug: "accessories",
    subcategory: "Watches",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p25",
    name: "Structured Cap — Olive",
    price: 249,
    mrp: 599,
    categorySlug: "accessories",
    subcategory: "Caps & Hats",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p26",
    name: "Canvas Everyday Backpack",
    price: 799,
    mrp: 1699,
    categorySlug: "accessories",
    subcategory: "Backpacks",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
  },
];

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.categorySlug === slug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

// Sample sizes, like the sample products above. Replace with the real ones.
const CATEGORY_SIZES: Record<string, string[]> = {
  clothing: ["S", "M", "L", "XL"],
  footwear: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
};

export function getSizes(product: Product) {
  return product.sizes ?? CATEGORY_SIZES[product.categorySlug] ?? [];
}

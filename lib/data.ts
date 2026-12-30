// This file is the single source of truth for site content today.
// It's structured to mirror what a database query would return, so
// swapping in Postgres/Supabase later means changing the fetch layer,
// not the shape every component already expects.

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  mrp: number;
  categorySlug: string;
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
    slug: "jeans",
    name: "Jeans",
    tagline: "Denim that earns its place",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "shirts",
    name: "Shirts",
    tagline: "Fits that don't fake the price tag",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "t-shirts",
    name: "T-Shirts",
    tagline: "Everyday tees, minus the markup",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "lowers",
    name: "Lowers",
    tagline: "Made for the gym and the sofa",
    image:
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "cargos",
    name: "Cargos",
    tagline: "More pockets, less spend",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Oversized Cotton Tee — Washed Black",
    price: 449,
    mrp: 999,
    categorySlug: "t-shirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p5",
    name: "Relaxed Fit Cargo Pants",
    price: 899,
    mrp: 1799,
    categorySlug: "cargos",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p7",
    name: "Full Sleeve Checked Shirt",
    price: 599,
    mrp: 1299,
    categorySlug: "shirts",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p10",
    name: "Slim Fit Stretch Jeans",
    price: 999,
    mrp: 2199,
    categorySlug: "jeans",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop",
    exclusive: true,
  },
  {
    id: "p11",
    name: "Track Joggers — Charcoal",
    price: 649,
    mrp: 1399,
    categorySlug: "lowers",
    image:
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p21",
    name: "Dry-Fit Gym Lowers",
    price: 499,
    mrp: 999,
    categorySlug: "lowers",
    image:
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop",
  },
];

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.categorySlug === slug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

/** Matches names and categories, so "tshirt", "t shirt" and "T-Shirts" all work. */
export function searchCatalogue(query: string) {
  const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const q = simplify(query);
  if (!q) return { products: [], categories: [] };
  const matchedCategories = categories.filter((c) => simplify(c.name).includes(q));
  return {
    categories: matchedCategories,
    products: products.filter(
      (p) =>
        simplify(p.name).includes(q) ||
        matchedCategories.some((c) => c.slug === p.categorySlug)
    ),
  };
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

// Sample sizes, like the sample products above. Replace with the real ones.
const CATEGORY_SIZES: Record<string, string[]> = {
  jeans: ["28", "30", "32", "34", "36"],
  shirts: ["S", "M", "L", "XL"],
  "t-shirts": ["S", "M", "L", "XL"],
  lowers: ["S", "M", "L", "XL"],
  cargos: ["S", "M", "L", "XL"],
};

export function getSizes(product: Product) {
  return product.sizes ?? CATEGORY_SIZES[product.categorySlug] ?? [];
}

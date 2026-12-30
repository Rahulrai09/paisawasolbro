import type { Product } from "./data";

// Test mode lets every product be bought, but orders are never saved or paid.
// It is on in Vercel previews and local development, never on the live site
// (see next.config.mjs).
export const TEST_MODE = process.env.NEXT_PUBLIC_STORE_TEST_MODE === "1";

/** Delivery charge per order in rupees. null = not decided, checkout is closed. */
export const DELIVERY_FEE: number | null = null;

export const MAX_QUANTITY = 5;
export const MAX_CART_LINES = 20;

export function canBuy(product: Product) {
  // Members-only picks stay locked until membership itself exists.
  return !product.exclusive && (TEST_MODE || product.forSale === true);
}

export function rupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

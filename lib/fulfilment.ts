// Who ships each product. Import this only from server code, so supplier names
// never reach a customer's browser.

// Product id -> supplier who ships it (dropshipping).
// A product that is not listed here ships from our own stock.
const SUPPLIERS: Record<string, string> = {
  // p2: "Supplier name",
};

export function getFulfilment(productId: string) {
  const supplier = SUPPLIERS[productId] ?? null;
  return { fulfilment: supplier ? "supplier" : "own_stock", supplier } as const;
}

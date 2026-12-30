import { getProductById, getSizes, type Product } from "./data";
import { canBuy, MAX_CART_LINES, MAX_QUANTITY } from "./store";

export type CartLine = { productId: string; size: string | null; quantity: number };

export type PaymentMethod = "test" | "cod";

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  test: "Test order (no payment)",
  cod: "Cash on delivery",
};

export type Customer = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export type OrderItem = {
  product_id: string;
  name: string;
  size: string | null;
  quantity: number;
  unit_price: number;
};

/** What the customer sees after ordering. */
export type OrderReceipt = {
  number: string;
  test: boolean;
  items: OrderItem[];
  subtotal: number;
  delivery_fee: number;
  total: number;
  payment_method: PaymentMethod;
};

export type ResolvedLine = CartLine & { product: Product };

/** Matches cart lines to products we can sell now. Prices come from the catalogue. */
export function resolveCart(lines: CartLine[]) {
  const resolved: ResolvedLine[] = [];
  const unavailable: CartLine[] = [];
  for (const line of lines) {
    const product = getProductById(line.productId);
    const sizes = product ? getSizes(product) : [];
    const sizeOk = sizes.length
      ? line.size !== null && sizes.includes(line.size)
      : line.size === null;
    if (product && canBuy(product) && sizeOk) resolved.push({ ...line, product });
    else unavailable.push(line);
  }
  const subtotal = resolved.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  return { resolved, unavailable, subtotal };
}

/** Reads cart lines from untrusted input. Returns null if anything is malformed. */
export function parseLines(value: unknown): CartLine[] | null {
  if (!Array.isArray(value) || value.length > MAX_CART_LINES) return null;
  const lines: CartLine[] = [];
  const seen = new Set<string>();
  for (const raw of value) {
    if (typeof raw !== "object" || raw === null) return null;
    const { productId, size, quantity } = raw as Record<string, unknown>;
    if (typeof productId !== "string") return null;
    if (size !== null && typeof size !== "string") return null;
    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_QUANTITY
    )
      return null;
    const key = JSON.stringify([productId, size]);
    if (seen.has(key)) return null;
    seen.add(key);
    lines.push({ productId, size, quantity });
  }
  return lines;
}

export type CustomerErrors = Partial<Record<keyof Customer, string>>;

export function parseCustomer(value: unknown): {
  customer: Customer;
  errors: CustomerErrors;
} {
  const raw = (typeof value === "object" && value !== null ? value : {}) as Record<
    string,
    unknown
  >;
  const text = (key: keyof Customer) => {
    const v = raw[key];
    return typeof v === "string" ? v.trim() : "";
  };
  const customer: Customer = {
    name: text("name"),
    // Accepts "+91 98765 43210", "098765 43210" and so on; stores 10 digits.
    phone: text("phone").replace(/[\s()-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, ""),
    email: text("email"),
    address: text("address"),
    city: text("city"),
    state: text("state"),
    pincode: text("pincode").replace(/\s/g, ""),
  };
  const errors: CustomerErrors = {};
  if (customer.name.length < 2 || customer.name.length > 100)
    errors.name = "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test(customer.phone))
    errors.phone = "Enter a 10-digit Indian mobile number.";
  if (customer.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email))
    errors.email = "Enter a valid email address.";
  if (customer.address.length < 8 || customer.address.length > 500)
    errors.address = "Enter your house number, street and area.";
  if (customer.city.length < 2 || customer.city.length > 100)
    errors.city = "Enter your city.";
  if (!INDIAN_STATES.includes(customer.state)) errors.state = "Choose your state.";
  if (!/^[1-9]\d{5}$/.test(customer.pincode)) errors.pincode = "Enter a 6-digit PIN code.";
  return { customer, errors };
}

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

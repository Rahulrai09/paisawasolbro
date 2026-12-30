// Server only: reads secrets and talks to the order database.
import type { PaymentMethod } from "./order";
import { DELIVERY_FEE, TEST_MODE } from "./store";

function database() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}

/** Payment methods a customer can use now. Empty means checkout is closed. */
export function availablePaymentMethods(): PaymentMethod[] {
  if (TEST_MODE) return ["test"];
  if (!database() || DELIVERY_FEE === null) return [];
  // An online payment provider is added here once one is chosen.
  return process.env.CASH_ON_DELIVERY === "true" ? ["cod"] : [];
}

/** Saves the order and its items together, and returns the saved order. */
export async function saveOrder(order: object): Promise<unknown> {
  const db = database();
  if (!db) throw new Error("Order database is not configured");
  const res = await fetch(`${db.url}/rest/v1/rpc/place_order`, {
    method: "POST",
    headers: {
      apikey: db.key,
      Authorization: `Bearer ${db.key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ payload: order }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  // The response body can repeat customer details, so keep it out of the logs.
  if (!res.ok) throw new Error(`Saving the order failed with status ${res.status}`);
  return res.json();
}

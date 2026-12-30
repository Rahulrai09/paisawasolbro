import { availablePaymentMethods, saveOrder } from "@/lib/checkout";
import { getFulfilment } from "@/lib/fulfilment";
import {
  parseCustomer,
  parseLines,
  resolveCart,
  type OrderItem,
  type OrderReceipt,
} from "@/lib/order";
import { DELIVERY_FEE, TEST_MODE } from "@/lib/store";

const UUID = /^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

function fail(status: number, error: string, extra: object = {}) {
  return Response.json({ error, ...extra }, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const json: unknown = await request.json();
    if (typeof json !== "object" || json === null) throw new Error();
    body = json as Record<string, unknown>;
  } catch {
    return fail(400, "That order could not be read. Please try again.");
  }

  const methods = availablePaymentMethods();
  if (methods.length === 0)
    return fail(503, "We are not taking orders yet. Please check back soon.");
  const method = methods.find((m) => m === body.paymentMethod);
  if (!method) return fail(400, "Choose a payment method.");

  const checkoutKey = body.checkoutKey;
  const lines = parseLines(body.lines);
  if (!lines?.length || typeof checkoutKey !== "string" || !UUID.test(checkoutKey))
    return fail(400, "That order could not be read. Please go back to your cart.");

  const { customer, errors } = parseCustomer(body.customer);
  if (Object.keys(errors).length > 0)
    return fail(400, "Please check the highlighted details.", { fields: errors });

  // Prices always come from our catalogue, never from the browser.
  const { resolved, unavailable, subtotal } = resolveCart(lines);
  if (unavailable.length > 0)
    return fail(409, "Something in your cart is no longer available. Please check your cart.");
  const deliveryFee = DELIVERY_FEE ?? 0;
  const total = subtotal + deliveryFee;
  if (body.expectedTotal !== total)
    return fail(409, "A price changed since you opened this page. Please reload and check the total.");

  const items: OrderItem[] = resolved.map((l) => ({
    product_id: l.product.id,
    name: l.product.name,
    size: l.size,
    quantity: l.quantity,
    unit_price: l.product.price,
  }));

  if (TEST_MODE) {
    const receipt: OrderReceipt = {
      number: `TEST-${checkoutKey.slice(0, 6).toUpperCase()}`,
      test: true,
      items,
      subtotal,
      delivery_fee: deliveryFee,
      total,
      payment_method: method,
    };
    return Response.json(receipt, { status: 201 });
  }

  try {
    const receipt = await saveOrder({
      checkout_key: checkoutKey,
      customer,
      items: items.map((i) => ({ ...i, ...getFulfilment(i.product_id) })),
      subtotal,
      delivery_fee: deliveryFee,
      total,
      payment_method: method,
    });
    return Response.json(receipt, { status: 201 });
  } catch (error) {
    console.error("Order not saved:", error instanceof Error ? error.message : error);
    return fail(502, "We could not save your order. Please try again in a minute.");
  }
}

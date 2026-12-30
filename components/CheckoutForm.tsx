"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearCart, useCart } from "@/lib/cart";
import {
  INDIAN_STATES,
  PAYMENT_LABELS,
  parseCustomer,
  resolveCart,
  type Customer,
  type CustomerErrors,
  type PaymentMethod,
} from "@/lib/order";
import { RECEIPT_KEY } from "@/lib/receipt";
import { DELIVERY_FEE, rupees, TEST_MODE } from "@/lib/store";

const FIELDS: {
  name: keyof Customer;
  label: string;
  autoComplete: string;
  type?: string;
  inputMode?: "numeric" | "tel" | "email";
  wide?: boolean;
}[] = [
  { name: "name", label: "Full name", autoComplete: "name", wide: true },
  { name: "phone", label: "Mobile number", autoComplete: "tel", type: "tel", inputMode: "tel" },
  { name: "email", label: "Email", autoComplete: "email", type: "email", inputMode: "email" },
  { name: "address", label: "House number, street and area", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "pincode", label: "PIN code", autoComplete: "postal-code", inputMode: "numeric" },
  { name: "state", label: "State", autoComplete: "address-level1", wide: true },
];

export default function CheckoutForm({ methods }: { methods: PaymentMethod[] }) {
  const lines = useCart();
  const { resolved, unavailable, subtotal } = resolveCart(lines);
  const router = useRouter();
  const [method, setMethod] = useState<PaymentMethod | undefined>(methods[0]);
  const [errors, setErrors] = useState<CustomerErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  // One key per visit to this page, so a retry cannot create a second order.
  const checkoutKey = useRef<string | null>(null);

  if (sending && lines.length === 0) return <p>Order placed. One moment…</p>;

  if (resolved.length === 0 || unavailable.length > 0) {
    return (
      <p className="text-paper/70">
        {unavailable.length > 0
          ? "Something in your cart is no longer available. "
          : "Your cart is empty. "}
        <Link href="/cart" className="font-semibold text-gold underline focus-ring">
          Go to your cart
        </Link>
      </p>
    );
  }

  if (methods.length === 0) {
    return (
      <p className="text-paper/70">
        We are not taking orders yet. Your cart is saved on this device, so please
        check back soon.
      </p>
    );
  }

  const total = subtotal + (DELIVERY_FEE ?? 0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const parsed = parseCustomer(Object.fromEntries(new FormData(form)));
    setErrors(parsed.errors);
    setError(null);
    const firstError = FIELDS.find((f) => parsed.errors[f.name]);
    if (firstError) {
      (form.elements.namedItem(firstError.name) as HTMLElement | null)?.focus();
      return;
    }

    setSending(true);
    checkoutKey.current ??= crypto.randomUUID();
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkoutKey: checkoutKey.current,
          lines,
          customer: parsed.customer,
          paymentMethod: method,
          expectedTotal: total,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.fields ?? {});
        setError(data.error);
        setSending(false);
        return;
      }
      try {
        sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(data));
      } catch {
        // Without storage the next page cannot list the order, but it is placed.
      }
      clearCart();
      router.push("/order-placed");
    } catch {
      setError(
        "We could not reach the store. Check your connection and press the button again. Pressing it again will not create a second order."
      );
      setSending(false);
    }
  }

  const inputClass =
    "focus-ring mt-1.5 w-full rounded-lg border border-paper/25 bg-ink px-3.5 py-3 text-base text-paper";

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 md:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-8">
        {TEST_MODE && (
          <p className="rounded-lg bg-inkSoft p-4 text-sm">
            <strong>Test checkout.</strong> Nothing is paid, saved or shipped.
          </p>
        )}
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-4 font-display text-xl">DELIVERY DETAILS</legend>
          {FIELDS.map((f) => {
            const common = {
              id: f.name,
              name: f.name,
              autoComplete: f.autoComplete,
              "aria-invalid": Boolean(errors[f.name]),
              "aria-describedby": errors[f.name] ? `${f.name}-error` : undefined,
              className: inputClass,
              onChange: () => setErrors((prev) => ({ ...prev, [f.name]: undefined })),
            };
            return (
              <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
                <label htmlFor={f.name} className="text-sm font-semibold">
                  {f.label}
                </label>
                {f.name === "state" ? (
                  <select {...common} defaultValue="">
                    <option value="" disabled>
                      Choose a state
                    </option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <input {...common} type={f.type ?? "text"} inputMode={f.inputMode} />
                )}
                {errors[f.name] && (
                  <p id={`${f.name}-error`} className="mt-1 text-sm text-rust">
                    {errors[f.name]}
                  </p>
                )}
              </div>
            );
          })}
        </fieldset>

        <fieldset>
          <legend className="mb-3 font-display text-xl">PAYMENT</legend>
          {methods.map((m) => (
            <label key={m} className="flex items-center gap-3 py-1.5">
              <input
                type="radio"
                name="paymentMethod"
                checked={method === m}
                onChange={() => setMethod(m)}
                className="h-4 w-4 accent-gold"
              />
              {PAYMENT_LABELS[m]}
            </label>
          ))}
        </fieldset>
      </div>

      <aside className="h-fit rounded-2xl bg-inkSoft p-6">
        <h2 className="font-display text-xl">YOUR ORDER</h2>
        <ul className="mt-4 flex flex-col gap-3 text-sm">
          {resolved.map((l) => (
            <li key={`${l.productId}-${l.size}`} className="flex justify-between gap-3">
              <span>
                {l.product.name}
                {l.size && `, ${l.size}`} × {l.quantity}
              </span>
              <span className="shrink-0">{rupees(l.product.price * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 flex flex-col gap-2 border-t border-inkLine pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>
              {DELIVERY_FEE === null ? "Not set yet" : DELIVERY_FEE === 0 ? "Free" : rupees(DELIVERY_FEE)}
            </dd>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <dt>Total</dt>
            <dd>{rupees(total)}</dd>
          </div>
        </dl>
        <button
          type="submit"
          disabled={sending}
          className="focus-ring mt-6 w-full rounded-full bg-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-rust disabled:opacity-60"
        >
          {sending ? "Placing order…" : TEST_MODE ? "Place test order" : "Place order"}
        </button>
        <p role="alert" className="mt-3 text-sm text-rust">
          {error}
        </p>
      </aside>
    </form>
  );
}

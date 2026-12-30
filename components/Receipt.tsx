"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { PAYMENT_LABELS, type OrderReceipt } from "@/lib/order";
import { RECEIPT_KEY } from "@/lib/receipt";
import { rupees } from "@/lib/store";

function readReceipt() {
  try {
    return sessionStorage.getItem(RECEIPT_KEY);
  } catch {
    return null;
  }
}

export default function Receipt() {
  const stored = useSyncExternalStore(() => () => {}, readReceipt, () => null);

  if (!stored) {
    return (
      <p className="text-paper/70">
        There is no recent order in this tab.{" "}
        <Link href="/" className="font-semibold text-gold underline focus-ring">
          Go to the store
        </Link>
      </p>
    );
  }

  const order: OrderReceipt = JSON.parse(stored);
  return (
    <>
      <h1 className="font-display text-4xl text-paper md:text-5xl">
        {order.test ? "TEST ORDER COMPLETE" : "ORDER PLACED"}
      </h1>
      <p className="mt-4">
        Order number <strong>{order.number}</strong>.{" "}
        {order.test
          ? "This was a test. Nothing was paid, saved or shipped."
          : "Please keep this number. You will need it if you contact us."}
      </p>
      <ul className="mt-8 flex flex-col divide-y divide-inkLine border-y border-inkLine">
        {order.items.map((i) => (
          <li
            key={`${i.product_id}-${i.size}`}
            className="flex justify-between gap-4 py-4 text-sm"
          >
            <span>
              {i.name}
              {i.size && `, ${i.size}`} × {i.quantity}
            </span>
            <span>{rupees(i.unit_price * i.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 flex flex-col gap-2 text-sm">
        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd>{rupees(order.delivery_fee)}</dd>
        </div>
        <div className="flex justify-between text-lg font-bold">
          <dt>Total</dt>
          <dd>{rupees(order.total)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Payment</dt>
          <dd>{PAYMENT_LABELS[order.payment_method]}</dd>
        </div>
      </dl>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-paper px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-gold focus-ring"
      >
        Keep shopping
      </Link>
    </>
  );
}

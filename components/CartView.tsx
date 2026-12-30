"use client";

import Image from "next/image";
import Link from "next/link";
import { setQuantity, useCart } from "@/lib/cart";
import { getProductById } from "@/lib/data";
import { resolveCart } from "@/lib/order";
import { MAX_QUANTITY, rupees } from "@/lib/store";

export default function CartView() {
  const { resolved, unavailable, subtotal } = resolveCart(useCart());

  if (resolved.length + unavailable.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-paper/60">Your cart is empty.</p>
        <Link
          href="/today"
          className="mt-5 inline-block rounded-full bg-paper px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-gold focus-ring"
        >
          See today&apos;s picks
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {unavailable.map((l) => (
        <div
          key={`${l.productId}-${l.size}`}
          className="flex items-center justify-between gap-4 rounded-xl bg-inkSoft p-4 text-sm"
        >
          <p>
            <strong>{getProductById(l.productId)?.name ?? "One item"}</strong> is no
            longer available.
          </p>
          <button
            type="button"
            onClick={() => setQuantity(l, 0)}
            className="shrink-0 font-semibold text-gold underline focus-ring"
          >
            Remove
          </button>
        </div>
      ))}

      <ul className="flex flex-col divide-y divide-inkLine border-y border-inkLine">
        {resolved.map((l) => (
          <li key={`${l.productId}-${l.size}`} className="flex gap-4 py-5">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-inkSoft">
              <Image
                src={l.product.image}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <Link
                href={`/product/${l.productId}`}
                className="font-roman font-bold text-paper hover:text-gold focus-ring"
              >
                {l.product.name}
              </Link>
              {l.size && <p className="text-xs text-paper/60">Size {l.size}</p>}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                <div className="flex items-center rounded-full border border-inkLine">
                  <button
                    type="button"
                    aria-label={`Remove one ${l.product.name}`}
                    onClick={() => setQuantity(l, l.quantity - 1)}
                    className="h-9 w-9 text-lg focus-ring"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{l.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Add one ${l.product.name}`}
                    disabled={l.quantity >= MAX_QUANTITY}
                    onClick={() => setQuantity(l, l.quantity + 1)}
                    className="h-9 w-9 text-lg focus-ring disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity(l, 0)}
                  className="text-xs font-semibold text-paper/60 underline hover:text-gold focus-ring"
                >
                  Remove
                </button>
                <span className="ml-auto font-roman font-bold">
                  {rupees(l.product.price * l.quantity)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {resolved.length > 0 && (
        <div className="flex flex-col items-end gap-4">
          <p className="text-lg">
            Subtotal <strong className="ml-3 font-roman text-2xl">{rupees(subtotal)}</strong>
          </p>
          {unavailable.length > 0 ? (
            <p className="text-sm text-rust">Remove unavailable items to check out.</p>
          ) : (
            <Link
              href="/checkout"
              className="w-full rounded-full bg-gold px-8 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white hover:bg-rust focus-ring sm:w-auto"
            >
              Check out
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

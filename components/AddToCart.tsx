"use client";

import { useState } from "react";
import Link from "next/link";
import { getSizes, type Product } from "@/lib/data";
import { addToCart } from "@/lib/cart";
import { canBuy, MAX_CART_LINES } from "@/lib/store";

export default function AddToCart({ product }: { product: Product }) {
  const sizes = getSizes(product);
  const [size, setSize] = useState<string | null>(null);
  const [message, setMessage] = useState<"added" | "size" | "full" | null>(null);

  if (!canBuy(product)) {
    return (
      <p className="w-fit rounded-full bg-inkSoft px-6 py-3 text-sm font-bold uppercase tracking-wide text-paper/60">
        Coming soon
      </p>
    );
  }

  function add() {
    if (sizes.length > 0 && size === null) return setMessage("size");
    const added = addToCart({ productId: product.id, size, quantity: 1 });
    setMessage(added ? "added" : "full");
  }

  return (
    <div className="flex flex-col gap-5">
      {sizes.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-paper/60">
            Size
          </legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setMessage(null);
                }}
                className={`focus-ring min-w-12 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  size === s
                    ? "border-gold bg-gold text-white"
                    : "border-inkLine text-paper/80 hover:border-gold hover:text-gold"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <button
        type="button"
        onClick={add}
        className="focus-ring w-full rounded-full bg-paper px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-gold sm:w-fit"
      >
        Add to cart
      </button>

      <p role="status" className="min-h-5 text-sm">
        {message === "added" && (
          <>
            Added to your cart.{" "}
            <Link href="/cart" className="font-semibold text-gold underline focus-ring">
              View cart
            </Link>
          </>
        )}
        {message === "size" && <span className="text-rust">Choose a size first.</span>}
        {message === "full" && (
          <span className="text-rust">
            Your cart is full ({MAX_CART_LINES} different items).
          </span>
        )}
      </p>
    </div>
  );
}

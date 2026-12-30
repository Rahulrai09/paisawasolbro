"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartLink() {
  const count = useCart().reduce((sum, l) => sum + l.quantity, 0);
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative flex h-9 w-9 shrink-0 items-center justify-center text-paper transition-colors hover:text-gold focus-ring"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 8h14l-1 12H6L5 8zM9 8V7a3 3 0 0 1 6 0v1"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { parseLines, type CartLine } from "./order";
import { MAX_CART_LINES, MAX_QUANTITY } from "./store";

const KEY = "paisawasolbro-cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cart: CartLine[] | null = null;

function read(): CartLine[] {
  if (cart === null) {
    try {
      cart = parseLines(JSON.parse(localStorage.getItem(KEY) ?? "[]")) ?? EMPTY;
    } catch {
      cart = EMPTY;
    }
  }
  return cart;
}

function write(next: CartLine[]) {
  cart = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked. The cart then lasts until the tab is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    // Another tab changed the cart.
    if (e.key === KEY || e.key === null) {
      cart = null;
      listener();
    }
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

const same = (a: CartLine, b: Omit<CartLine, "quantity">) =>
  a.productId === b.productId && a.size === b.size;

/** Returns false if the cart has no room for another product. */
export function addToCart(line: CartLine): boolean {
  const lines = read();
  if (lines.some((l) => same(l, line))) {
    write(
      lines.map((l) =>
        same(l, line)
          ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + line.quantity) }
          : l
      )
    );
    return true;
  }
  if (lines.length >= MAX_CART_LINES) return false;
  write([...lines, line]);
  return true;
}

export function setQuantity(line: CartLine, quantity: number) {
  write(
    quantity < 1
      ? read().filter((l) => !same(l, line))
      : read().map((l) =>
          same(l, line) ? { ...l, quantity: Math.min(MAX_QUANTITY, quantity) } : l
        )
  );
}

export function clearCart() {
  write([]);
}

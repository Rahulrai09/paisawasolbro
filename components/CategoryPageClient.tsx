"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, Product } from "@/lib/data";
import CategoryProducts from "./CategoryProducts";

export default function CategoryPageClient({
  category,
  products,
}: {
  category: Category;
  products: Product[];
}) {
  const searchParams = useSearchParams();
  const subFromUrl = searchParams.get("sub");
  // The URL is the single source of truth, so nav links work on this page too.
  const active =
    subFromUrl && category.subcategories.includes(subFromUrl)
      ? subFromUrl
      : "All";

  function selectSub(sub: string) {
    const query = sub === "All" ? "" : `?sub=${encodeURIComponent(sub)}`;
    window.history.replaceState(null, "", `/category/${category.slug}${query}`);
  }

  // Animate only when the filter changes, so the products already in the HTML
  // don't blink when this takes over from the server-rendered list.
  const [initial, setInitial] = useState<string | null>(active);
  if (initial !== null && initial !== active) setInitial(null);

  return (
    <CategoryProducts
      category={category}
      products={products}
      active={active}
      onSelect={selectSub}
      animate={initial === null}
    />
  );
}

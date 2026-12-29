"use client";

import type { Category, Product } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function CategoryProducts({
  category,
  products,
  active = "All",
  onSelect,
  animate = false,
}: {
  category: Category;
  products: Product[];
  active?: string;
  onSelect?: (sub: string) => void;
  animate?: boolean;
}) {
  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.subcategory === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {["All", ...category.subcategories].map((sub) => {
          const isActive = active === sub;
          return (
            <button
              key={sub}
              onClick={() => onSelect?.(sub)}
              className={`focus-ring rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition-all duration-300 ${
                isActive
                  ? "border-gold bg-gold text-white"
                  : "border-inkLine text-paper/70 hover:border-gold/60 hover:text-gold"
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div
          key={active}
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className={animate ? "animate-fadeInUp" : undefined}
              style={animate ? { animationDelay: `${i * 60}ms` } : undefined}
            >
              <ProductCard product={p} locked={p.exclusive} />
            </div>
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-paper/50">
          No picks in this filter yet — check back soon.
        </p>
      )}
    </div>
  );
}

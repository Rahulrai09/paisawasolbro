import { products } from "@/lib/data";
import ProductCard from "./ProductCard";

const PICKS = products.filter((p) => !p.exclusive).slice(0, 8);

export default function TodaysPicks() {
  return (
    <section
      id="today"
      className="border-t border-paper/10 bg-inkSoft/40 px-5 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <span className="eyebrow price-tag price-tag--gold tilt-l mb-3">
            In the store
          </span>
          <h2 className="font-display text-3xl text-paper md:text-5xl">
            TODAY&apos;S PICKS
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {PICKS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

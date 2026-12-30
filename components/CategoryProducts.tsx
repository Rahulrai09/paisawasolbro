import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function CategoryProducts({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-paper/50">
        Nothing here yet — check back soon.
      </p>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} locked={p.exclusive} />
      ))}
    </div>
  );
}

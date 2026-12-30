import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { getCategoryBySlug, getProductById, products } from "@/lib/data";
import { rupees } from "@/lib/store";

// Members-only picks have no page of their own while they are locked.
const getOpenProduct = (id: string) => {
  const product = getProductById(id);
  return product && !product.exclusive ? product : undefined;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.filter((p) => !p.exclusive).map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getOpenProduct((await params).id);
  return product ? { title: `${product.name} — Paisawasolbro` } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getOpenProduct((await params).id);
  if (!product) notFound();
  const category = getCategoryBySlug(product.categorySlug);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-16">
        {category && (
          <Link
            href={`/category/${category.slug}`}
            className="mb-6 inline-block text-xs font-semibold uppercase tracking-wide text-paper/60 hover:text-gold focus-ring"
          >
            ← {category.name}
          </Link>
        )}
        <div className="grid gap-8 md:grid-cols-2 md:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-inkSoft">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm text-paper/50">{product.subcategory}</p>
              <h1 className="mt-1 font-roman text-3xl font-bold text-paper md:text-4xl">
                {product.name}
              </h1>
            </div>
            <p className="flex items-baseline gap-3 font-roman">
              <span className="text-3xl font-bold text-paper">{rupees(product.price)}</span>
              <span className="text-base text-paper/40 line-through">
                {rupees(product.mrp)}
              </span>
            </p>
            <AddToCart product={product} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

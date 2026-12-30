import Link from "next/link";
import { categories } from "@/lib/data";
import CartLink from "./CartLink";
import SearchBar from "./SearchBar";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link
          href="/"
          className="font-display text-xl tracking-wide text-paper focus-ring"
        >
          PAISAWASOL<span className="text-gold">BRO</span>
        </Link>

        <nav
          aria-label="Categories"
          className="hidden gap-6 font-body text-sm font-semibold uppercase tracking-wide text-paper/80 lg:flex"
        >
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="whitespace-nowrap transition-colors hover:text-gold focus-ring"
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block lg:w-60">
          <SearchBar />
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#subscribe"
            className="price-tag price-tag--gold whitespace-nowrap focus-ring transition-transform hover:-translate-y-0.5 max-md:px-2.5 max-md:text-[0.6rem]"
          >
            Unlock ₹99/mo
          </a>
          <CartLink />
        </div>
      </div>

      {/* Phones and tablets: search and categories get their own rows */}
      <div className="border-t border-paper/10 px-5 py-2.5 lg:hidden">
        <SearchBar />
      </div>
      <nav
        aria-label="Categories"
        className="flex gap-1.5 overflow-x-auto border-t border-paper/10 px-3 py-2 font-body text-[0.68rem] font-semibold uppercase tracking-wide lg:hidden"
      >
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="shrink-0 rounded-full border border-inkLine px-3 py-1.5 text-paper/80 focus-ring"
          >
            {c.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

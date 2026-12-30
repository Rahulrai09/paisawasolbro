import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-10 md:py-24">
        <span className="eyebrow price-tag price-tag--gold tilt-l mb-4">
          Who we are
        </span>
        <h1 className="font-display text-4xl text-paper md:text-6xl">
          ABOUT PAISAWASOLBRO
        </h1>
        <div className="mt-8 flex flex-col gap-5 text-sm leading-relaxed text-paper/75 md:text-base">
          <p>
            Paisawasolbro started with one simple idea — good-looking,
            good-quality fashion shouldn&apos;t need a big budget.
          </p>
          <p>
            We pick clothing, footwear, fragrance and accessories we think are
            worth the money, and sell them to you here. Some orders ship from
            us and some ship straight from our suppliers.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}

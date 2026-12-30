import type { Metadata } from "next";
import CartView from "@/components/CartView";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Your cart — Paisawasolbro",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto min-h-[50vh] max-w-4xl px-5 py-12 md:px-10 md:py-16">
        <h1 className="mb-8 font-display text-4xl text-paper md:text-5xl">YOUR CART</h1>
        <CartView />
      </main>
      <Footer />
    </>
  );
}

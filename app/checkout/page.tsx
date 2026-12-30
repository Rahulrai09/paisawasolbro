import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { availablePaymentMethods } from "@/lib/checkout";

export const metadata: Metadata = {
  title: "Checkout — Paisawasolbro",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto min-h-[50vh] max-w-5xl px-5 py-12 md:px-10 md:py-16">
        <h1 className="mb-8 font-display text-4xl text-paper md:text-5xl">CHECKOUT</h1>
        <CheckoutForm methods={availablePaymentMethods()} />
      </main>
      <Footer />
    </>
  );
}

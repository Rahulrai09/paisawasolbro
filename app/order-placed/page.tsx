import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Receipt from "@/components/Receipt";

export const metadata: Metadata = {
  title: "Order placed — Paisawasolbro",
  robots: { index: false },
};

export default function OrderPlacedPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto min-h-[50vh] max-w-2xl px-5 py-12 md:px-10 md:py-16">
        <Receipt />
      </main>
      <Footer />
    </>
  );
}

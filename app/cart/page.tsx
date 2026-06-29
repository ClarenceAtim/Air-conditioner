import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  description:
    "Review the cooling systems in your cart and complete your order by email — we confirm availability and payment within 24 hours.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Your cart
      </h1>
      <CartView />
    </div>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "@/components/ShopClient";
import { products, categories } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop All Cooling Systems",
  description:
    "Browse our full range of portable air conditioners, split systems, window ACs, tower fans, evaporative coolers and smart thermostats. Filter by category and sort by price.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop All Cooling Systems | CoolEurope Store",
    description:
      "Browse portable ACs, split systems, window units, fans, evaporative coolers and smart thermostats — free EU shipping.",
    url: "/shop",
  },
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Shop cooling systems
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Everything you need to beat the heat — from compact fans to whole-home
          split systems. Free EU shipping and a 2-year warranty on every order.
        </p>
      </header>

      <Suspense fallback={<p className="text-muted">Loading products…</p>}>
        <ShopClient products={products} categories={categories} />
      </Suspense>
    </div>
  );
}

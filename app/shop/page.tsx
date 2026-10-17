import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "@/components/ShopClient";
import { products, categories } from "@/data/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop Air Conditioners, Heat Pumps and Cooling Systems",
  description:
    "Buy air conditioners, heat pumps, multi-split systems, portable ACs, window units, fans and smart thermostats. Daikin, Mitsubishi Electric, Toshiba, Panasonic and more. Shipped worldwide.",
  keywords: [
    "buy air conditioner online",
    "heat pump",
    "split air conditioner",
    "portable air conditioner",
    "multi-split system",
    "Daikin",
    "Mitsubishi Electric",
    "inverter air conditioner",
    "air conditioner worldwide shipping",
  ],
  alternates: { canonical: "/shop" },
  openGraph: {
    title: `Shop Air Conditioners and Heat Pumps | ${site.name}`,
    description:
      "Air conditioners, heat pumps, portable ACs, multi-split systems, fans and thermostats. We ship worldwide.",
    url: "/shop",
  },
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Shop air conditioners and heat pumps
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Cooling in summer and heating in winter, for every room: portable
          units, wall-mounted splits, heat pumps and multi-split systems for the
          whole home. We ship worldwide. Tell us your country and we confirm
          delivery time, voltage and plug type before you pay.
        </p>
      </header>

      <Suspense fallback={<p className="text-muted">Loading products…</p>}>
        <ShopClient products={products} categories={categories} />
      </Suspense>
    </div>
  );
}
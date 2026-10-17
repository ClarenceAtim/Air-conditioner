import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import Newsletter from "@/components/Newsletter";
import Reveal from "@/components/Reveal";
import { getFeaturedProducts, categories } from "@/data/products";
import { site } from "@/lib/site";
import {
  ArrowRightIcon,
  SnowflakeIcon,
  TruckIcon,
  ShieldIcon,
  MailIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: `${site.name} — Air Conditioners and Heat Pumps, Shipped Worldwide`,
  description:
    "Buy air conditioners, heat pumps, multi-split systems, portable ACs, fans and smart thermostats online. Daikin, Mitsubishi Electric, Toshiba, Panasonic, Midea and more. We ship worldwide.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: `${site.name} — Cool in Summer, Warm in Winter`,
    description:
      "Air conditioners and heat pumps from leading brands, shipped worldwide.",
    url: "/",
  },
};

const whyChooseUs = [
  {
    icon: SnowflakeIcon,
    title: "Cooling and heating in one",
    text: "Air conditioners, heat pumps and multi-split systems that cool in summer and heat efficiently in winter.",
  },
  {
    icon: TruckIcon,
    title: "We ship worldwide",
    text: "Tell us your country and we confirm delivery time, shipping cost, voltage and plug type before you pay.",
  },
  {
    icon: ShieldIcon,
    title: "Brands you can trust",
    text: "Daikin, Mitsubishi Electric, Toshiba, Panasonic, Midea, Hisense and more. Warranty terms are confirmed for every product.",
  },
  {
    icon: MailIcon,
    title: "Personal, human service",
    text: "Order online or message us on WhatsApp. A real person confirms availability and payment within 24 hours.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 8);

  return (
    <>
      <Hero />
      <TrustBadges />

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Featured air conditioners and heat pumps
            </h2>
            <p className="mt-2 text-muted">
              Popular units picked from our range, for every room and budget.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
          >
            View all products
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Shop by category
            </h2>
            <p className="mt-2 text-muted">
              From portable units and fans to heat pumps and multi-split systems
              for the whole home. Find exactly what you need.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, i) => (
              <Reveal key={category.slug} delay={i * 0.05}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink">
            Why choose {site.shortName}
          </h2>
          <p className="mt-2 text-muted">
            Quality brands, honest prices and service that actually helps.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Newsletter />
      </section>
    </>
  );
}
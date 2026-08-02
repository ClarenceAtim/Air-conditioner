import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import Testimonials from "@/components/Testimonials";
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
  title: `${site.name} — Air Conditioners & Cooling Systems, Free EU Delivery`,
  description:
    "Shop premium air conditioners and cooling systems across Europe — portable ACs, split systems, window units, evaporative coolers, tower fans and smart thermostats. Free EU shipping, 2-year warranty, 30-day returns.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: `${site.name} — Beat the Heat Across Europe`,
    description:
      "Premium air conditioners and cooling systems with free EU delivery and a 2-year warranty.",
    url: "/",
  },
};

const whyChooseUs = [
  {
    icon: SnowflakeIcon,
    title: "Curated for European homes",
    text: "Every unit is hand-picked and tested for the climates, voltages and window types found across the UK and EU.",
  },
  {
    icon: TruckIcon,
    title: "Fast, free EU delivery",
    text: "Free shipping on every order, with most deliveries arriving within 2–5 working days.",
  },
  {
    icon: ShieldIcon,
    title: "Backed by real warranty",
    text: "A 2-year warranty as standard and up to 5 years on split-system compressors, with EU-based support.",
  },
  {
    icon: MailIcon,
    title: "Personal, human service",
    text: "Order by email and a real person confirms availability and payment within 24 hours. No bots, no hassle.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Hero />
      <TrustBadges />

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Featured cooling systems
            </h2>
            <p className="mt-2 text-muted">
              Our bestsellers, loved by thousands of customers across Europe.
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
              From pocket-friendly fans to whole-home split systems — find exactly
              what you need.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
            Premium products, honest prices and service that actually helps.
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

      {/* Testimonials */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Testimonials />
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Newsletter />
      </section>
    </>
  );
}

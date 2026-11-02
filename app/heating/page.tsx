import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Faq } from "@/data/content";
import {
  SnowflakeIcon,
  LeafIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Heat Pumps for Winter Heating",
  description:
    "Shop air-to-air heat pumps for efficient winter heating across Europe. Daikin, Mitsubishi Electric, Panasonic, Toshiba and more \u2014 free EU delivery today.",
  alternates: { canonical: "/heating" },
  openGraph: {
    title: `Heat Pumps for Winter Heating | ${site.name}`,
    description:
      "Air-to-air heat pumps that heat in winter and cool in summer. Models from Daikin, Mitsubishi Electric, Panasonic, Toshiba and more.",
    url: "/heating",
  },
};

const heatPumpProducts = products.filter((p) => p.category === "heat-pumps");

const faqs: Faq[] = [
  {
    question: "Do heat pumps work when it is freezing outside?",
    answer:
      "Air-to-air heat pumps extract heat from the outdoor air and can keep heating in cold weather, though their output falls as temperatures drop. Sizing the unit correctly for your room and climate matters more than the brand \u2014 check the operating range and efficiency figures on each product page.",
  },
  {
    question: "Can one unit really both heat and cool?",
    answer:
      "Yes. Every model in this collection is a reverse-cycle heat pump: it runs its refrigeration cycle in one direction to cool in summer and reverses it to heat in winter. One outdoor unit, one indoor unit, comfort all year.",
  },
  {
    question: "Do I need professional installation?",
    answer:
      "Wall-mounted split systems need a certified installer \u2014 the refrigerant circuit must be evacuated and charged, and the outdoor unit mounted securely. Monoblock models need no outdoor unit or refrigerant work. Tell us your country before ordering and we confirm delivery time, voltage and plug type.",
  },
];

const benefits = [
  {
    icon: SnowflakeIcon,
    title: "One unit, two seasons",
    text: "Heats through winter, cools through summer. No second appliance, no seasonal swap-over.",
  },
  {
    icon: LeafIcon,
    title: "No boiler, no fuel deliveries",
    text: "Heat pumps run on electricity \u2014 no gas connection, no oil tank, no annual boiler service.",
  },
  {
    icon: CheckIcon,
    title: "Inverter-driven comfort",
    text: "Inverter models vary their output instead of switching on and off, holding a steady temperature with lower running costs.",
  },
];

export default function HeatingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Winter Heating", path: "/heating" },
        ])}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-surface-2">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700">
            <SnowflakeIcon className="h-4 w-4" />
            Winter heating collection
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Heat pumps for winter heating
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            Air-to-air heat pumps from Daikin, Mitsubishi Electric, Panasonic,
            Toshiba, Fujitsu, Hisense, Midea and more \u2014 efficient winter
            warmth and summer cooling from a single unit, delivered across
            Europe.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop?category=heat-pumps"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-brand-700"
            >
              Browse all heat pumps
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/blog/air-conditioner-size-european-apartment"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink hover:border-brand-300"
            >
              Sizing guide
            </Link>
          </div>
        </div>
      </section>

      {/* Why heat pumps */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Why heat your home with a heat pump?
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {benefits.map((b) => (
            <Reveal key={b.title}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6">
                <b.icon className="h-8 w-8 text-brand-600" />
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Shop winter heating
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            {heatPumpProducts.length} air-to-air heat pumps, all capable of
            heating in winter and cooling in summer. Prices in EUR with free EU
            delivery.
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {heatPumpProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Choosing guidance */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Choosing the right heat pump
          </h2>
          <div className="mt-5 space-y-4 leading-7 text-muted">
            <p>
              <strong className="text-ink">Match capacity to the room.</strong>{" "}
              A unit sized for your actual space heats steadily and cheaply;
              an oversized one short-cycles and wastes energy. Our{" "}
              <Link
                href="/blog/air-conditioner-size-european-apartment"
                className="text-brand-600 underline hover:text-brand-700"
              >
                sizing guide for European apartments
              </Link>{" "}
              walks through the calculation.
            </p>
            <p>
              <strong className="text-ink">
                Compare efficiency on the product page.
              </strong>{" "}
              Each model lists its efficiency ratings \u2014 higher SCOP means
              cheaper heating over the winter. The{" "}
              <Link
                href="/blog/eu-energy-label-air-conditioners-explained"
                className="text-brand-600 underline hover:text-brand-700"
              >
                EU energy label guide
              </Link>{" "}
              explains how to read them.
            </p>
            <p>
              <strong className="text-ink">
                Plan for professional installation.
              </strong>{" "}
              Split systems need a certified installer for the refrigerant
              circuit and outdoor unit. Monoblock models skip that step
              entirely \u2014 check the details on each product page.
            </p>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Winter heating FAQs
          </h2>
        </Reveal>
        <div className="mt-6">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}

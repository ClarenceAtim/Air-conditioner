import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowRightIcon, SnowflakeIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description:
    "Free shipping across the EU and worldwide delivery from Eurocooling. We confirm delivery time and shipping cost for your country before you pay.",
  alternates: { canonical: "/shipping" },
  openGraph: {
    title: `Shipping & Delivery | ${site.name}`,
    description:
      "Free EU shipping and worldwide delivery. We confirm voltage, plug type, delivery time and shipping cost for your country before you pay.",
    url: "/shipping",
  },
};

export default function ShippingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-surface-2">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700">
            <SnowflakeIcon className="h-4 w-4" />
            Shipping &amp; Delivery
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Free EU shipping. Worldwide delivery.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            Every order is confirmed within 24 hours. Before you pay, we
            confirm the delivery time and shipping cost for your country — so
            there are no surprises.
          </p>
        </div>
      </section>

      {/* Free EU shipping */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Free shipping across the EU
        </h2>
        <p className="mt-4 leading-7 text-muted">
          Orders delivered within the European Union ship free. The price you
          see on the product page is the price you pay, including VAT — no
          delivery charge is added at checkout for EU addresses.
        </p>
      </section>

      {/* Worldwide */}
      <section className="bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            We ship worldwide
          </h2>
          <p className="mt-4 leading-7 text-muted">
            We deliver to customers across Europe, North America, Africa, Asia,
            the Middle East, South America and Oceania. Shipping outside the EU
            is quoted per order, because the cost depends on the size of the
            unit and where it is going.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Tell us your country when you order — by email or on WhatsApp.",
              "We confirm the delivery time and shipping cost for your country before you pay.",
              "We also confirm voltage and plug type, so the unit you receive works where you live.",
              "Your order is confirmed within 24 hours, and we share secure payment instructions with the confirmation.",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3 text-ink">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  ✓
                </span>
                <span className="text-muted">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How ordering works */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          How ordering works
        </h2>
        <p className="mt-4 leading-7 text-muted">
          Add items to your cart and tap “Complete Order by Email”, or use “Buy
          Now via Email” on any product. Your email app opens with the order
          details pre-filled — just add your delivery address and send. We reply
          within 24 hours to confirm your order, confirm delivery time and
          shipping cost for your country, and share secure payment instructions.
        </p>
        <p className="mt-4 leading-7 text-muted">
          Questions before you order? Email us at{" "}
          <Link
            href={`mailto:${site.email}`}
            className="font-medium text-brand-600 hover:text-brand-700"
          >
            {site.email}
          </Link>{" "}
          or message us on WhatsApp at {site.phone}.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Shop cooling systems
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-7 py-3.5 font-semibold text-ink transition-colors hover:border-brand-300"
          >
            Contact our team
          </Link>
        </div>
      </section>
    </>
  );
}

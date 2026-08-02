import type { Metadata } from "next";
import { site } from "@/lib/site";
import { faqs } from "@/data/content";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import { MailIcon, TruckIcon, ShieldIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with the ${site.name} team. Questions about products, orders or delivery? We reply within 24 hours.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | ${site.name}`,
    description: `Get in touch with ${site.name}. We reply within 24 hours.`,
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Get in touch
        </h1>
        <p className="mt-3 text-muted">
          Have a question about a product, your order or delivery? We&apos;re
          here to help and reply within 24 hours.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Form */}
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="sr-only">
            Contact form
          </h2>
          <ContactForm />
        </section>

        {/* Info */}
        <section aria-labelledby="info-heading" className="space-y-6">
          <h2 id="info-heading" className="text-xl font-bold text-ink">
            Other ways to reach us
          </h2>

          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <MailIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold text-ink">Email us</p>
              <p className="text-sm text-brand-600">{site.email}</p>
              <p className="text-xs text-muted">
                Or use the form — we reply within 24 hours.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <TruckIcon className="h-6 w-6 text-brand-600" />
              <p className="mt-3 font-semibold text-ink">Free EU shipping</p>
              <p className="text-sm text-muted">
                To {site.markets.join(", ")}.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <ShieldIcon className="h-6 w-6 text-brand-600" />
              <p className="mt-3 font-semibold text-ink">2-year warranty</p>
              <p className="text-sm text-muted">
                Plus 30-day no-quibble returns.
              </p>
            </div>
          </div>

          <p className="rounded-2xl bg-brand-50 p-5 text-sm leading-6 text-brand-900">
            <strong>Placing an order?</strong> Add items to your cart and choose
            “Proceed to Checkout”, or use “Buy Now” on any product to check out
            in seconds. We&apos;ll confirm availability and send secure payment
            instructions within 24 hours.
          </p>
        </section>
      </div>

      {/* FAQ */}
      <section className="mx-auto mt-20 max-w-3xl" aria-labelledby="faq-heading">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-ink"
          >
            Frequently asked questions
          </h2>
          <p className="mt-2 text-muted">
            Everything you need to know about ordering, shipping and warranties.
          </p>
        </div>
        <div className="mt-8">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}

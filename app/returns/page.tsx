import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "Returns & Warranty",
  description:
    "Eurocooling returns and warranty information: 30-day returns window, warranty support and how to contact us about an order.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink">Returns &amp; Warranty</h1>
      <p className="mt-5 text-lg leading-8 text-muted">
        Changed your mind or received a faulty item? Contact us first and we will
        confirm the next step before you send anything back.
      </p>
      <section className="mt-10 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-ink">30-day returns</h2>
          <p className="mt-3 leading-7 text-muted">
            You can contact us within 30 days of delivery to start a return. Email
            us with your order number and we will confirm return instructions and
            eligibility before you post the item. Please do not return an item
            before we confirm the return address and instructions.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-ink">Warranty support</h2>
          <p className="mt-3 leading-7 text-muted">
            Warranty cover is confirmed for your product on the product page and
            your order confirmation. If your item develops a fault, contact us
            with your order number, a short description of the problem and photos
            or video if you have them. We will confirm the warranty next step for
            your product.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-ink">Damaged or wrong item</h2>
          <p className="mt-3 leading-7 text-muted">
            If your order arrives damaged or you receive the wrong item, contact
            us as soon as possible with your order number and photos of the item
            and packaging so we can put it right.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-ink">Contact us</h2>
          <p className="mt-3 leading-7 text-muted">
            Email <Link href={`mailto:${site.email}`} className="font-medium text-brand-600 hover:underline">{site.email}</Link> or
            message us on WhatsApp at {site.phone}. Your statutory consumer rights
            are not affected.
          </p>
        </div>
      </section>
    </main>
  );
}

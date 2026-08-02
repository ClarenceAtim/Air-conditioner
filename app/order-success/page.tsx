import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import {
  CheckIcon,
  TruckIcon,
  MailIcon,
  ArrowRightIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Order Successful",
  description: "Thank you! Your order has been received.",
  alternates: { canonical: "/order-success" },
  robots: { index: false, follow: false },
};

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
        <CheckIcon className="h-10 w-10" />
      </div>

      <h1 className="mt-8 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Order successful!
      </h1>
      <p className="mt-3 text-lg text-muted">
        Thank you for shopping with {site.name}. Your order has been received.
      </p>

      {order && (
        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm">
          <span className="text-muted">Order number</span>
          <span className="font-bold tracking-wide text-ink">{order}</span>
        </div>
      )}

      <div className="mt-10 space-y-4 rounded-2xl border border-line bg-surface p-6 text-left sm:p-8">
        <h2 className="text-lg font-bold text-ink">What happens next?</h2>

        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <MailIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-ink">Check your inbox</p>
            <p className="text-sm text-muted">
              A confirmation email is on its way with your order details. (Do
              check your spam folder just in case.)
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <CheckIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-ink">We confirm your order</p>
            <p className="text-sm text-muted">
              Our team confirms availability and sends secure payment
              instructions within 24 hours.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <TruckIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-ink">Free EU delivery</p>
            <p className="text-sm text-muted">
              Once payment is confirmed, we ship your order free across the EU,
              backed by a 2-year warranty.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Continue shopping
          <ArrowRightIcon className="h-5 w-5" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3 font-semibold text-ink transition-colors hover:bg-surface-3"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import { TruckIcon, ShieldIcon, LockIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Complete your order securely. Enter your shipping details and place your order — we confirm availability and payment within 24 hours.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/cart" className="hover:text-brand-600">
          Cart
        </Link>{" "}
        <span aria-hidden="true">/</span>{" "}
        <span className="font-medium text-ink">Checkout</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Checkout
      </h1>

      <div className="mt-4 mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <LockIcon className="h-4 w-4 text-brand-600" /> Secure checkout
        </span>
        <span className="inline-flex items-center gap-1.5">
          <TruckIcon className="h-4 w-4 text-brand-600" /> Free EU shipping
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldIcon className="h-4 w-4 text-brand-600" /> 2-year warranty
        </span>
      </div>

      <CheckoutForm />
    </div>
  );
}

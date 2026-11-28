"use client";

import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { useCart } from "@/context/CartContext";
import { formatPrice, site } from "@/lib/site";
import { LockIcon, TrashIcon, ArrowRightIcon, CartIcon } from "@/components/icons";

export default function CartView() {
  const {
    items,
    subtotal,
    vat,
    total,
    itemCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-3 text-muted">
          <CartIcon className="h-8 w-8" />
        </div>
        <h2 className="mt-6 text-xl font-semibold text-ink">
          Your cart is empty
        </h2>
        <p className="mt-2 text-muted">
          Looks like you haven&apos;t added any cooling systems yet.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Start shopping
          <ArrowRightIcon className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
      {/* Items */}
      <div className="lg:col-span-2">
        <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 p-4 sm:p-6">
              <Link
                href={`/products/${item.id}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-3"
              >
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <Link
                    href={`/products/${item.id}`}
                    className="font-semibold text-ink hover:text-brand-600"
                  >
                    {item.name}
                  </Link>
                  <span className="font-semibold text-ink">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {formatPrice(item.price)} each
                </p>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-lg border border-line">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-9 w-9 items-center justify-center text-ink hover:bg-surface-3"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-9 w-9 items-center justify-center text-ink hover:bg-surface-3"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-red-600"
                  >
                    <TrashIcon className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-between">
          <Link
            href="/shop"
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            ← Continue shopping
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-muted hover:text-red-600"
          >
            Clear cart
          </button>
        </div>
      </div>

      {/* Summary */}
      <aside className="lg:col-span-1">
        <div className="sticky top-20 rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-bold text-ink">Order summary</h2>

          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">
                Items total ({itemCount} item{itemCount === 1 ? "" : "s"})
              </dt>
              <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">
                VAT included ({Math.round(site.vatRate * 100)}%)
              </dt>
              <dd className="font-medium text-ink">{formatPrice(vat)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="font-medium text-green-600">Free in the EU</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base">
              <dt className="font-bold text-ink">Total</dt>
              <dd className="font-extrabold text-ink">{formatPrice(total)}</dd>
            </div>
          </dl>

          {/* Proceed to secure checkout */}
          <Link
            href="/checkout"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700"
          >
            Proceed to Checkout
            <ArrowRightIcon className="h-5 w-5" />
          </Link>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-muted">
            <LockIcon className="h-3.5 w-3.5" />
            Secure checkout — we confirm your order within 24 hours.
          </p>
        </div>
      </aside>
    </div>
  );
}

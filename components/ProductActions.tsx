"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { buildOrderMailto } from "@/lib/order";
import { CartIcon, MailIcon, CheckIcon } from "@/components/icons";

/**
 * Quantity selector + Add to Cart + "Buy Now via Email" for the product
 * detail page. The email button uses a mailto: link pre-filled with this
 * product, the chosen quantity, VAT and total.
 */
export default function ProductActions({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const mailto = buildOrderMailto([
    { name: product.name, price: product.price, quantity },
  ]);

  function handleAdd() {
    addToCart(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      {/* Quantity */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-ink">Quantity</span>
        <div className="inline-flex items-center rounded-lg border border-line">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-ink hover:bg-surface-3 disabled:opacity-40"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
          >
            −
          </button>
          <span
            className="w-12 text-center text-base font-semibold"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-ink hover:bg-surface-3"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <button
        type="button"
        onClick={handleAdd}
        disabled={!product.inStock}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-brand-600 px-6 py-3.5 text-base font-semibold text-brand-700 transition-colors hover:bg-brand-50 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-400"
      >
        {added ? (
          <>
            <CheckIcon className="h-5 w-5" /> Added to cart
          </>
        ) : (
          <>
            <CartIcon className="h-5 w-5" />
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </>
        )}
      </button>

      {/* Buy now via email — bright blue, full width, email icon */}
      <a
        href={mailto}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700"
      >
        <MailIcon className="h-5 w-5" />
        Buy Now via Email
      </a>

      <p className="text-center text-xs text-muted">
        We&apos;ll reply within 24 hours to confirm your order and send payment
        instructions. Prefer to bundle items?{" "}
        <Link href="/cart" className="font-medium text-brand-600 hover:underline">
          Use the cart
        </Link>
        .
      </p>
    </div>
  );
}

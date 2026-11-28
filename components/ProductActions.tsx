"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { CartIcon, ArrowRightIcon, CheckIcon } from "@/components/icons";

/**
 * Quantity selector + Add to Cart + Buy Now for the product detail page.
 * "Buy Now" adds the chosen quantity to the cart and goes straight to the
 * secure checkout.
 */
export default function ProductActions({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    addToCart(product, quantity);
    router.push("/checkout");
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

      {/* Buy now — bright blue, full width, goes straight to checkout */}
      <button
        type="button"
        onClick={handleBuyNow}
        disabled={!product.inStock}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Buy Now
        <ArrowRightIcon className="h-5 w-5" />
      </button>

      <p className="text-center text-xs text-muted">
        Secure checkout · Free EU shipping · No payment taken until we confirm your order. Prefer
        to bundle items?{" "}
        <Link href="/cart" className="font-medium text-brand-600 hover:underline">
          Use the cart
        </Link>
        .
      </p>
    </div>
  );
}

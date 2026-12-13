import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import type { Product } from "@/data/products";
import { getCategoryName } from "@/data/products";
import { formatPrice } from "@/lib/site";
import StarRating from "@/components/StarRating";

/** Product summary card used across the home and shop pages. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-xl hover:shadow-slate-200/60">
      <Link
        href={`/products/${product.id}`} prefetch={false}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-3"
      >
        <SmartImage
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
        {product.featured && product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-cyan-accent px-3 py-1 text-xs font-semibold text-white">
            Bestseller
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
          {getCategoryName(product.category)}
        </p>
        <h3 className="mt-1 text-base font-semibold leading-snug text-ink">
          <Link href={`/products/${product.id}`} prefetch={false} className="hover:text-brand-600">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted">
          {product.shortDescription}
        </p>

        {product.reviews > 0 && (
          <div className="mt-2">
            <StarRating rating={product.rating} reviews={product.reviews} />
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span>
            <span className="block text-lg font-bold text-ink">
              {formatPrice(product.price)}
            </span>
            <span className="block text-xs text-muted">incl. VAT · Free EU shipping</span>
          </span>
          <Link
            href={`/products/${product.id}`} prefetch={false}
            className="rounded-lg bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { notFound } from "next/navigation";
import {
  products,
  getProductById,
  getCategoryName,
  getRelatedProducts,
} from "@/data/products";
import { site, formatPrice } from "@/lib/site";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";

// Pre-render every product page at build time. Every product id is listed
// here, so any other id should 404 rather than render on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: "Product not found" };
  }

  const url = `/products/${product.id}`;
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${product.name} | ${site.name}`,
      description: product.shortDescription,
      url,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${site.name}`,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);

  // JSON-LD structured data for the product (rich results / SEO).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.fullDescription,
    image: `${site.url}${product.image}`,
    category: getCategoryName(product.category),
    brand: { "@type": "Brand", name: site.name },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      url: `${site.url}/products/${product.id}`,
      priceCurrency: site.currency,
      price: product.price.toFixed(2),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: site.name },
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-brand-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className="hover:text-brand-600">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-brand-600"
            >
              {getCategoryName(product.category)}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface-3">
          <SmartImage
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Details */}
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-brand-600">
            {getCategoryName(product.category)}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <StarRating rating={product.rating} reviews={product.reviews} />
            <span
              className={`inline-flex items-center gap-1 text-sm font-medium ${
                product.inStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.inStock ? (
                <>
                  <CheckIcon className="h-4 w-4" /> In stock
                </>
              ) : (
                "Out of stock"
              )}
            </span>
          </div>

          <p className="mt-5 text-3xl font-extrabold text-ink">
            {formatPrice(product.price)}
            <span className="ml-2 text-sm font-normal text-muted">
              incl. VAT
            </span>
          </p>

          <p className="mt-5 leading-7 text-muted">{product.shortDescription}</p>

          <div className="mt-8">
            <ProductActions product={product} />
          </div>
        </div>
      </div>

      {/* Full description + specs */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <h2 className="text-xl font-bold text-ink">Product description</h2>
          <p className="mt-4 leading-7 text-muted">{product.fullDescription}</p>
        </article>

        <section aria-labelledby="specs-heading">
          <h2 id="specs-heading" className="text-xl font-bold text-ink">
            Key specifications
          </h2>
          <table className="mt-4 w-full overflow-hidden rounded-xl border border-line text-sm">
            <tbody className="divide-y divide-line">
              {product.specs.map((spec) => (
                <tr key={spec.label} className="even:bg-surface-2">
                  <th
                    scope="row"
                    className="w-1/2 px-4 py-3 text-left font-medium text-ink"
                  >
                    {spec.label}
                  </th>
                  <td className="px-4 py-3 text-muted">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related-heading">
          <div className="flex items-end justify-between">
            <h2 id="related-heading" className="text-2xl font-bold text-ink">
              You might also like
            </h2>
            <Link
              href={`/shop?category=${product.category}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              See all
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

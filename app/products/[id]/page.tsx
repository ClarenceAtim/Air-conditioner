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
import ReviewForm from "@/components/ReviewForm";
import JsonLd from "@/components/JsonLd";
import { productSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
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
  const categoryName = getCategoryName(product.category);

  // JSON-LD structured data for rich results (Product offer/rating + breadcrumb).
  const structuredData: Record<string, unknown>[] = [
    productSchema(product, categoryName),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
      { name: categoryName, path: `/shop/${product.category}` },
      { name: product.name, path: `/products/${product.id}` },
    ]),
  ];
  if (product.faqs && product.faqs.length > 0) {
    structuredData.push(faqSchema(product.faqs));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={structuredData} />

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
              href={`/shop/${product.category}`}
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
            {product.reviews > 0 && (
              <StarRating rating={product.rating} reviews={product.reviews} />
            )}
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

          <p className="mt-2 text-sm font-medium text-green-700">
            Free EU shipping · No extra EU import tax · EU delivery usually
            2–5 working days after payment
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

      {/* FAQs */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="mt-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface">
            {product.faqs.map((faq) => (
              <details key={faq.question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {faq.question}
                  <span className="text-brand-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Learn more */}
      {product.relatedLinks && product.relatedLinks.length > 0 && (
        <section
          className="mt-16 rounded-2xl border border-line bg-surface p-6"
          aria-labelledby="learn-more-heading"
        >
          <h2 id="learn-more-heading" className="text-lg font-bold text-ink">
            Learn more
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {product.relatedLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 font-medium text-brand-600 hover:text-brand-700"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Customer reviews */}
      <section className="mt-16" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading" className="text-2xl font-bold text-ink">
          Customer reviews
        </h2>
        {product.reviews > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StarRating rating={product.rating} reviews={product.reviews} />
            <p className="text-sm text-muted">
              Based on {product.reviews} verified{" "}
              {product.reviews === 1 ? "review" : "reviews"}.
            </p>
          </div>
        ) : (
          <p className="mt-4 text-muted">
            No verified reviews yet — be the first to share yours.
          </p>
        )}
        <p className="mt-2 text-sm text-muted">
          Reviews are checked before they appear on this page. Your email
          address is never shown.
        </p>
        {product.reviewList && product.reviewList.length > 0 && (
          <ul className="mt-6 space-y-5">
            {product.reviewList.map((review) => (
              <li
                key={`${review.name}-${review.date}`}
                className="rounded-2xl border border-line bg-surface p-5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <StarRating rating={review.rating} />
                  <span className="text-sm font-semibold text-ink">
                    {review.name}
                  </span>
                  <span className="text-xs text-muted">{review.date}</span>
                  <span className="text-xs font-medium text-green-700">
                    Verified buyer
                  </span>
                </div>
                <p className="mt-3 leading-7 text-muted">{review.text}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 max-w-2xl">
          <ReviewForm productId={product.id} productName={product.name} />
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related-heading">
          <div className="flex items-end justify-between">
            <h2 id="related-heading" className="text-2xl font-bold text-ink">
              You might also like
            </h2>
            <Link
              href={`/shop/${product.category}`}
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


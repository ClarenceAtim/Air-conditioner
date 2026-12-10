/**
 * Schema.org / JSON-LD builders for structured data.
 *
 * Every builder returns a plain object that is serialised into a
 * <script type="application/ld+json"> tag via the <JsonLd> component. Keeping
 * them here means the markup stays consistent and testable across the site.
 */
import { site } from "@/lib/site";
import type { Product } from "@/data/products";

/** Absolute URL from a site-relative path. */
export function abs(path: string): string {
  if (path.startsWith("http")) return path;
  return `${site.url}${path.startsWith("/") ? "" : "/"}${path}`;
}

const socialUrls = [
  site.social.instagram,
  site.social.facebook,
  site.social.twitter.startsWith("@")
    ? `https://twitter.com/${site.social.twitter.slice(1)}`
    : site.social.twitter,
];

/** Sitewide Organization node — brand identity, contact and social profiles. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: abs("/opengraph-image"),
    description: site.description,
    email: site.email,
    sameAs: socialUrls,
    areaServed: site.markets,
    contactPoint: {
      "@type": "ContactPoint",
      email: site.email,
      contactType: "customer support",
      availableLanguage: ["English"],
    },
  };
}

/** Sitewide WebSite node. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList for a page's navigational trail. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

/** Product node with Offer and AggregateRating. */
export function productSchema(product: Product, categoryName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [abs(product.image)],
    description: product.shortDescription,
    sku: product.id,
    mpn: product.id,
    category: categoryName,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url: abs(`/products/${product.id}`),
      priceCurrency: site.currency,
      price: product.price.toFixed(2),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: { "@id": `${site.url}/#organization` },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0",
          currency: site.currency,
        },
        shippingDestination: site.markets.map((name) => ({
          "@type": "DefinedRegion",
          name,
        })),
      },
    },
    aggregateRating:
      product.reviews > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: product.rating.toFixed(1),
            reviewCount: product.reviews,
            bestRating: "5",
            worstRating: "1",
          }
        : undefined,
    review:
      product.reviewList && product.reviewList.length > 0
        ? product.reviewList.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            datePublished: r.date,
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(r.rating),
              bestRating: "5",
              worstRating: "1",
            },
            reviewBody: r.text,
          }))
        : undefined,
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/** FAQPage node built from a list of question/answer pairs. */
export function faqSchema(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

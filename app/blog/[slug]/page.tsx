import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SmartImage from "@/components/SmartImage";
import JsonLd from "@/components/JsonLd";
import { blogPosts, getAllPosts, getPostBySlug } from "@/data/blog";
import { site } from "@/lib/site";
import { abs, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { ArrowRightIcon } from "@/components/icons";

// Pre-render every blog post at build time; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${post.title} | ${site.name}`,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const structuredData: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: abs(post.cover),
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: { "@type": "Organization", name: post.author || site.name },
      publisher: { "@id": `${site.url}/#organization` },
      keywords: post.keywords.join(", "),
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": abs(`/blog/${post.slug}`),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];
  if (post.faqs.length > 0) structuredData.push(faqSchema(post.faqs));

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={structuredData} />

      <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/blog" className="hover:text-brand-600">
          Blog
        </Link>{" "}
        <span aria-hidden="true">/</span>{" "}
        <span className="font-medium text-ink">{post.tags[0]}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-brand-50 px-2.5 py-1 font-medium text-brand-700"
            >
              {t}
            </span>
          ))}
          <span className="text-muted">
            {formatDate(post.date)} · {post.readingTime}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{post.excerpt}</p>
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-surface-3">
        <SmartImage
          src={post.cover}
          alt={post.coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          priority
        />
      </div>

      <div className="mt-10 space-y-5 text-[17px] leading-8 text-ink/90">
        {post.intro.map((p, i) => (
          <p key={`intro-${i}`}>{p}</p>
        ))}

        {post.sections.map((section) => (
          <section key={section.heading} className="pt-4">
            <h2 className="mb-3 mt-8 text-2xl font-bold tracking-tight text-ink">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, i) => (
              <p key={`${section.heading}-p-${i}`} className="mb-4">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mb-4 space-y-2">
                {section.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.subsections?.map((sub) => (
              <div key={sub.heading}>
                <h3 className="mb-2 mt-6 text-xl font-semibold tracking-tight text-ink">
                  {sub.heading}
                </h3>
                {sub.paragraphs.map((p, i) => (
                  <p key={`${sub.heading}-p-${i}`} className="mb-4">
                    {p}
                  </p>
                ))}
                {sub.bullets && (
                  <ul className="mb-4 space-y-2">
                    {sub.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}
      </div>

      {/* Related products / categories */}
      {post.relatedLinks && post.relatedLinks.length > 0 && (
        <section className="mt-12 rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-bold text-ink">Explore related products</h2>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {post.relatedLinks.map((link) => (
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

      {/* FAQs */}
      {post.faqs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface">
            {post.faqs.map((faq) => (
              <details key={faq.question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {faq.question}
                  <span className="text-brand-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <div className="mt-12 rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-accent p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Ready to beat the heat?</h2>
        <p className="mx-auto mt-2 max-w-md text-brand-50">
          Browse premium cooling and refrigeration systems with free EU shipping
          and a 2-year warranty.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 transition-transform hover:scale-[1.02]"
          >
            Shop cooling systems
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
          <Link
            href="/products/midea-portasplit-12000-btu"
            className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Midea PortaSplit — no drilling
          </Link>
          <Link
            href="/shop/portable-air-conditioners"
            className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Portable air conditioners
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Contact our team
          </Link>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold text-ink">Keep reading</h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-brand-300"
              >
                <div className="relative aspect-[16/10]">
                  <SmartImage
                    src={r.cover}
                    alt={r.coverAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold leading-5 text-ink group-hover:text-brand-600">
                    {r.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{r.readingTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { getAllPosts } from "@/data/blog";
import { site } from "@/lib/site";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Cooling Guides & Tips for Europe",
  description:
    "Expert guides on air conditioning and cooling across Europe — portable ACs, split systems, evaporative coolers, tower fans and smart thermostats. Buyer's guides, comparisons and heatwave tips for the UK, France, Germany, Spain, Italy and the whole EU.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Cooling Guides & Tips for Europe | ${site.name}`,
    description:
      "Buyer's guides, comparisons and heatwave tips to help you stay cool across Europe.",
    url: "/blog",
  },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          The Eurocooling Blog
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Cooling guides &amp; tips for Europe
        </h1>
        <p className="mt-3 text-muted">
          Everything you need to choose, use and get the most from your cooling
          system — wherever you are in Europe.
        </p>
      </header>

      {/* Featured post */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mt-12 grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-brand-300 lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] lg:aspect-auto">
            <SmartImage
              src={featured.cover}
              alt={featured.coverAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {featured.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-brand-50 px-2.5 py-1 font-medium text-brand-700"
                >
                  {t}
                </span>
              ))}
              <span className="text-muted">
                {formatDate(featured.date)} · {featured.readingTime}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-ink group-hover:text-brand-600">
              {featured.title}
            </h2>
            <p className="mt-3 text-muted">{featured.excerpt}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand-600">
              Read the guide
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      )}

      {/* Rest */}
      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-brand-300"
          >
            <div className="relative aspect-[16/10]">
              <SmartImage
                src={post.cover}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                {post.tags.slice(0, 1).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-brand-50 px-2.5 py-1 font-medium text-brand-700"
                  >
                    {t}
                  </span>
                ))}
                <span>{post.readingTime}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold leading-6 text-ink group-hover:text-brand-600">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted">
                {post.excerpt}
              </p>
              <span className="mt-auto pt-4 text-sm font-semibold text-brand-600">
                Read more →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

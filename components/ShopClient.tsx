"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product, Category, CategorySlug } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortKey = "newest" | "price-asc" | "price-desc";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

/** Lower-case, drop punctuation, and turn "12,000" into "12000" so numbers match. */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/(\d),(?=\d)/g, "$1")
    .replace(/[^a-z0-9.+ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Turns a search phrase into words: "Heat Pumps 12,000" -> ["heat","pump","12000"]. */
function toTokens(query: string): string[] {
  return normalize(query)
    .split(" ")
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .map((t) => (t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t))
    .filter(Boolean);
}

export default function ShopClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";
  const urlQuery = searchParams.get("q") ?? "";
  const [sort, setSort] = useState<SortKey>("newest");

  // What is typed in the box. The address bar follows it after a short pause.
  const [text, setText] = useState(urlQuery);
  const pushed = useRef(urlQuery);

  // The navbar search (or the back button) changed the address: follow it.
  useEffect(() => {
    if (urlQuery !== pushed.current) {
      pushed.current = urlQuery;
      setText(urlQuery);
    }
  }, [urlQuery]);

  // Typing: update the address bar 250 ms after the visitor stops typing.
  useEffect(() => {
    if (text === pushed.current) return;
    const timer = setTimeout(() => {
      pushed.current = text;
      const params = new URLSearchParams(window.location.search);
      if (text.trim()) params.set("q", text);
      else params.delete("q");
      const query = params.toString();
      router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
    }, 250);
    return () => clearTimeout(timer);
  }, [text, router]);

  function selectCategory(slug: CategorySlug | "all") {
    const params = new URLSearchParams(window.location.search);
    if (slug === "all") params.delete("category");
    else params.set("category", slug);
    if (text.trim()) params.set("q", text);
    else params.delete("q");
    pushed.current = text;
    const query = params.toString();
    router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
  }

  function clearSearch() {
    setText("");
  }

  // Searchable text for every product: name, model, category, description, specs.
  const index = useMemo(() => {
    const categoryName = new Map(categories.map((c) => [c.slug, c.name]));
    return products.map((product) => {
      const hay = normalize(
        [
          product.name,
          product.id.replace(/-/g, " "),
          categoryName.get(product.category) ?? "",
          product.shortDescription,
          ...product.specs.map((s) => `${s.label} ${s.value}`),
        ].join(" ")
      );
      return { product, hay, compact: hay.replace(/ /g, "") };
    });
  }, [products, categories]);

  const tokens = useMemo(() => toTokens(text), [text]);

  const visible = useMemo(() => {
    const list = index
      .filter(({ product, hay, compact }) => {
        if (activeCategory !== "all" && product.category !== activeCategory) {
          return false;
        }
        return tokens.every(
          (t) => hay.includes(t) || (/\d/.test(t) && compact.includes(t))
        );
      })
      .map(({ product }) => product);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }
    return list;
  }, [index, activeCategory, tokens, sort]);

  const searching = text.trim().length > 0;

  return (
    <div>
      {/* Search */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="mb-6 flex items-center gap-2"
      >
        <label htmlFor="shop-search" className="sr-only">
          Search products
        </label>
        <input
          id="shop-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by name, brand, model or type, e.g. heat pump, Daikin, 12000 BTU"
          autoComplete="off"
          className="h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink outline-none focus:border-brand-500"
        />
        {searching && (
          <button
            type="button"
            onClick={clearSearch}
            className="h-12 shrink-0 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-3"
          >
            Clear
          </button>
        )}
      </form>

      {/* Controls */}
      <div className="flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Category filter */}
        <div
          className="-mb-px flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          <button
            type="button"
            onClick={() => selectCategory("all")}
            aria-pressed={activeCategory === "all"}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === "all"
                ? "bg-brand-600 text-white"
                : "bg-surface-3 text-ink hover:bg-brand-50"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => selectCategory(c.slug)}
              aria-pressed={activeCategory === c.slug}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === c.slug
                  ? "bg-brand-600 text-white"
                  : "bg-surface-3 text-ink hover:bg-brand-50"
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-muted">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink outline-none focus:border-brand-500"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result count */}
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing {visible.length} product{visible.length === 1 ? "" : "s"}
        {searching && ` for “${text.trim()}”`}
        {activeCategory !== "all" &&
          ` in ${
            categories.find((c) => c.slug === activeCategory)?.name ?? ""
          }`}
      </p>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center text-muted">
          <p>
            {searching
              ? `No products match “${text.trim()}”.`
              : "No products found in this category."}
          </p>
          <p className="mt-2 text-sm">
            Try a shorter word such as “daikin”, “heat pump” or “portable”, or
            message us on WhatsApp and we will find the right unit for you.
          </p>
          {searching && (
            <button
              type="button"
              onClick={clearSearch}
              className="mt-4 rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  );
}
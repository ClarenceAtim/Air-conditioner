"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product, Category, CategorySlug } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortKey = "newest" | "price-asc" | "price-desc";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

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
  const [sort, setSort] = useState<SortKey>("newest");

  function selectCategory(slug: CategorySlug | "all") {
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") params.delete("category");
    else params.set("category", slug);
    const query = params.toString();
    router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
  }

  const visible = useMemo(() => {
    const list =
      activeCategory === "all"
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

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
  }, [products, activeCategory, sort]);

  return (
    <div>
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
        <p className="mt-16 text-center text-muted">
          No products found in this category.
        </p>
      )}
    </div>
  );
}

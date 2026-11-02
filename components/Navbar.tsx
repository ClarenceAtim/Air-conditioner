"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { site } from "@/lib/site";
import { CartIcon, MenuIcon, CloseIcon, SnowflakeIcon } from "@/components/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/heating", label: "Heating" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Quick searches shown under the search box. */
const suggestions = ["Heat pump", "Daikin", "Portable", "Multi-split", "12000 BTU"];

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export default function Navbar() {
  const { itemCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Put the cursor in the search box as soon as it opens.
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  function closeSearch() {
    setSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/75">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-cyan-accent text-white">
            <SnowflakeIcon className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight">{site.name}</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-600 ${
                  isActive(link.href) ? "text-brand-600" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Search */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface-3"
            aria-expanded={searchOpen}
            aria-controls="site-search"
            aria-label={searchOpen ? "Close search" : "Search products"}
            onClick={() => setSearchOpen((v) => !v)}
          >
            {searchOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <SearchIcon className="h-5 w-5" />
            )}
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface-3"
            aria-label={`Cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          >
            <CartIcon className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      {searchOpen && (
        <div id="site-search" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <form
              role="search"
              onSubmit={submitSearch}
              className="flex items-center gap-2"
            >
              <label htmlFor="site-search-input" className="sr-only">
                Search products
              </label>
              <input
                id="site-search-input"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") closeSearch();
                }}
                placeholder="Search air conditioners, heat pumps, brands or models"
                autoComplete="off"
                className="h-11 w-full rounded-lg border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Search
              </button>
            </form>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">Popular:</span>
              {suggestions.map((s) => (
                <Link
                  key={s}
                  href={`/shop?q=${encodeURIComponent(s)}`}
                  onClick={closeSearch}
                  className="rounded-full bg-surface-3 px-3 py-1 font-medium text-ink transition-colors hover:bg-brand-50"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-surface md:hidden">
          <ul className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-base font-medium transition-colors hover:bg-surface-3 ${
                    isActive(link.href) ? "text-brand-600" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-base font-medium text-brand-600 transition-colors hover:bg-surface-3"
              >
                Cart {itemCount > 0 && `(${itemCount})`}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
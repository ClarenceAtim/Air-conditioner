import Link from "next/link";
import { site } from "@/lib/site";
import { categories } from "@/data/products";
import { SnowflakeIcon, MailIcon } from "@/components/icons";

export default function Footer() {
  const year = 2026; // build-time constant; update or compute server-side as needed

  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-cyan-accent text-white">
                <SnowflakeIcon className="h-5 w-5" />
              </span>
              <span className="text-lg tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Premium cooling systems delivered free across the EU, backed by a
              2-year warranty and 30-day returns.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              <MailIcon className="h-4 w-4" />
              {site.email}
            </Link>
          </div>

          {/* Shop */}
          <nav aria-label="Shop categories">
            <h2 className="text-sm font-semibold text-ink">Shop</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-muted hover:text-brand-600">
                  All Products
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/shop/${c.slug}`}
                    className="text-muted hover:text-brand-600"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="text-sm font-semibold text-ink">Company</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted hover:text-brand-600">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-muted hover:text-brand-600">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-muted hover:text-brand-600">
                  Returns &amp; Warranty
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-brand-600">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted hover:text-brand-600">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-muted hover:text-brand-600">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-muted hover:text-brand-600">
                  Shop
                </Link>
              </li>
            </ul>
          </nav>

          {/* Trust */}
          <div>
            <h2 className="text-sm font-semibold text-ink">Why Eurocooling</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <Link href="/shipping" className="text-muted hover:text-brand-600">
                  Free EU Shipping
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-muted hover:text-brand-600">
                  2-Year Warranty
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-muted hover:text-brand-600">
                  30-Day Returns
                </Link>
              </li>
              <li>Secure Payment</li>
            </ul>
            <p className="mt-4 text-sm text-muted">
              Shipping to: {site.markets.join(", ")}.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-sm text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted">
            Prices include EU VAT where applicable.
          </p>
        </div>
      </div>
    </footer>
  );
}


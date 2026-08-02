/**
 * Central site configuration.
 * Swap these placeholders for your real store details before going live.
 */
export const site = {
  name: "CoolEurope Store",
  shortName: "CoolEurope",
  tagline: "Beat the Heat. Shop Europe's Best Cooling Systems.",
  description:
    "Premium portable air conditioners, split systems, window ACs, evaporative coolers, tower fans and smart thermostats — delivered free across the EU with a 2-year warranty.",
  email: "contact@cooleuropestore.com",
  /**
   * Inbox that receives new order notifications. Overridable at runtime with
   * ORDER_NOTIFICATION_EMAIL so it can be changed without a redeploy.
   */
  orderEmail: "eurocoolingstore@gmail.com",
  domain: "cooleuropestore.com",
  url: "https://cooleuropestore.com",
  locale: "en_GB",
  currency: "EUR",
  vatRate: 0.2, // 20% EU VAT, shown on the email order summary
  social: {
    twitter: "@cooleuropestore",
    instagram: "https://instagram.com/cooleuropestore",
    facebook: "https://facebook.com/cooleuropestore",
  },
  // Countries we ship to / target
  markets: ["United Kingdom", "France", "Germany", "Spain", "Italy"],
} as const;

/** Format a number as a EUR price string, e.g. 1299 -> "€1,299.00". */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: site.currency,
  }).format(value);
}

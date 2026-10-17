/**
 * Central site configuration.
 * Swap these placeholders for your real store details before going live.
 */
export const site = {
  name: "Eurocooling",
  shortName: "Eurocooling",
  tagline: "Air Conditioners and Heat Pumps, Shipped Worldwide.",
  description:
    "Buy portable air conditioners, split systems, heat pumps and multi-split systems from Daikin, Mitsubishi Electric, Toshiba, Panasonic, Samsung, Midea and more. Shipped worldwide.",
  email: "eurocoolingstore@gmail.com",
  /**
   * Inbox that receives new order notifications. Overridable at runtime with
   * ORDER_NOTIFICATION_EMAIL so it can be changed without a redeploy.
   */
  orderEmail: "eurocoolingstore@gmail.com",
  phone: "+1 917-323-1461",
  whatsapp: "https://wa.me/19173231461",
  domain: "eurocooling.store",
  url: "https://www.eurocooling.store",
  locale: "en_GB",
  currency: "EUR",
  vatRate: 0.2, // 20% EU VAT, shown on the email order summary
  social: {
    twitter: "@cooleuropestore",
    instagram: "https://instagram.com/cooleuropestore",
    facebook: "https://facebook.com/cooleuropestore",
  },
  // Regions we ship to
  markets: [
    "Europe",
    "North America",
    "Africa",
    "Asia",
    "Middle East",
    "South America",
    "Oceania",
  ],
} as const;

/** Format a number as a EUR price string, e.g. 1299 -> "€1,299.00". */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: site.currency,
  }).format(value);
}
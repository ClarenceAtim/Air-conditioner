import { site, formatPrice } from "@/lib/site";
import type { CartItem } from "@/context/CartContext";

interface OrderLine {
  name: string;
  price: number;
  quantity: number;
}

/**
 * Build a `mailto:` link that opens the customer's email client with a
 * pre-filled order. Used by the Cart ("Complete Order by Email") and the
 * product page ("Buy Now via Email").
 */
export function buildOrderMailto(lines: OrderLine[]): string {
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const vat = subtotal * site.vatRate;
  const total = subtotal + vat;

  const itemLines = lines
    .map(
      (l) =>
        `• ${l.name} — Qty ${l.quantity} × ${formatPrice(l.price)} = ${formatPrice(
          l.price * l.quantity
        )}`
    )
    .join("\n");

  const body = [
    `Hello ${site.name} team,`,
    "",
    "I'd like to place the following order:",
    "",
    itemLines,
    "",
    "----------------------------------------",
    `Subtotal: ${formatPrice(subtotal)}`,
    `VAT (${Math.round(site.vatRate * 100)}%): ${formatPrice(vat)}`,
    `Order total: ${formatPrice(total)}`,
    "----------------------------------------",
    "",
    "Please confirm availability and send payment instructions.",
    "",
    "My details:",
    "Full name: ",
    "Delivery address: ",
    "City / Postcode: ",
    "Country: ",
    "Phone (optional): ",
    "",
    "Thank you!",
  ].join("\n");

  const subject = `New Order - ${site.name}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/** Convenience wrapper for the whole cart. */
export function buildCartMailto(items: CartItem[]): string {
  return buildOrderMailto(
    items.map((i) => ({ name: i.name, price: i.price, quantity: i.quantity }))
  );
}

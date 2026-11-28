import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { site } from "@/lib/site";
import type { CheckoutItem, CustomerDetails } from "@/lib/checkout";
import type { PaymentMethodId } from "@/lib/payment";

export interface OrderTotals {
  subtotal: number;
  vat: number;
  total: number;
  itemCount: number;
}

export interface Order {
  orderNumber: string;
  createdAt: string; // ISO
  customer: CustomerDetails;
  items: CheckoutItem[];
  totals: OrderTotals;
  /** How the customer would like to pay (we reply with the payment details). */
  paymentMethods: PaymentMethodId[];
  /** The buyer's own method, when they ticked "Other". */
  paymentOther?: string;
}

/**
 * Product prices are VAT-inclusive final prices. The VAT figure is the
 * included VAT portion only; it is never added on top of the item total.
 */
export function computeTotals(items: CheckoutItem[]): OrderTotals {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const vat = subtotal - subtotal / (1 + site.vatRate);
  return {
    subtotal,
    vat,
    total: subtotal,
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
  };
}

/**
 * Human-friendly, hard-to-guess order number, e.g. `EC-20260802-4F9C2A`.
 * Date prefix for readability + random suffix to avoid collisions.
 */
export function generateOrderNumber(now = new Date()): string {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `EC-${date}-${rand}`;
}

/**
 * Best-effort local persistence. Appends the order as one JSON line to
 * `<ORDERS_DIR|os.tmpdir()>/eurocooling-orders.jsonl`.
 *
 * On serverless hosts (e.g. Vercel) the filesystem is ephemeral, so this is a
 * convenience log — the emailed copy sent to the store is the durable record.
 * Never throws: a failed write must not fail the customer's checkout.
 */
export async function saveOrder(order: Order): Promise<void> {
  try {
    const dir = process.env.ORDERS_DIR || path.join(os.tmpdir(), "eurocooling-orders");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "eurocooling-orders.jsonl");
    await fs.appendFile(file, JSON.stringify(order) + "\n", "utf8");
  } catch (err) {
    console.error("[orders] Failed to persist order locally:", err);
  }
}
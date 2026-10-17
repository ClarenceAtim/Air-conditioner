/**
 * Payment methods the buyer can tick at checkout.
 *
 * Nothing is paid on the website. The buyer only says how they would like to
 * pay; we reply by email with the payment details for that method.
 *
 * To remove a method, delete its line. To add one, copy a line and give it a
 * new unique `id`. Only list methods you can really accept.
 */
import type { CheckoutErrors } from "@/lib/checkout";

export const PAYMENT_METHODS = [
  {
    id: "bank-transfer",
    label: "Bank transfer (SEPA / IBAN)",
    short: "Bank transfer",
    hint: "Across Europe and worldwide",
  },
  {
    id: "paypal",
    label: "PayPal",
    short: "PayPal",
    hint: "Pay from your PayPal balance or linked card",
  },
  {
    id: "card",
    label: "Credit or debit card",
    short: "Card",
    hint: "Visa or Mastercard through a secure payment link",
  },
  {
    id: "revolut",
    label: "Revolut",
    short: "Revolut",
    hint: "Pay from your Revolut account",
  },
  {
    id: "wise",
    label: "Wise",
    short: "Wise",
    hint: "Low-cost international transfer",
  },
  {
    id: "ideal",
    label: "iDEAL",
    short: "iDEAL",
    hint: "Netherlands",
  },
  {
    id: "bancontact",
    label: "Bancontact",
    short: "Bancontact",
    hint: "Belgium",
  },
  {
    id: "other",
    label: "Other (tell us which)",
    short: "Other",
    hint: "Use a different method? Type it in the box that opens",
  },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];

/** Checkout errors, plus the payment-method error. */
export type FormErrors = CheckoutErrors & {
  paymentMethods?: string;
  paymentOther?: string;
};

const KNOWN_IDS: readonly string[] = PAYMENT_METHODS.map((m) => m.id);

/** Keeps only known, unique method ids (anything else the browser sends is dropped). */
export function normalisePaymentMethods(input: unknown): PaymentMethodId[] {
  if (!Array.isArray(input)) return [];
  const out: PaymentMethodId[] = [];
  for (const value of input) {
    if (
      typeof value === "string" &&
      KNOWN_IDS.includes(value) &&
      !out.includes(value as PaymentMethodId)
    ) {
      out.push(value as PaymentMethodId);
    }
  }
  return out;
}

/** The buyer's own method (only kept when "Other" is ticked). Max 100 characters. */
export function normalisePaymentOther(input: unknown, ids: readonly string[]): string {
  if (!ids.includes("other") || typeof input !== "string") return "";
  return input.replace(/\s+/g, " ").trim().slice(0, 100);
}

export function validatePaymentMethods(
  ids: readonly string[]
): string | undefined {
  return ids.length > 0 ? undefined : "Please choose at least one payment method.";
}

/** "Other" needs the buyer to say which method they mean. */
export function validatePaymentOther(
  ids: readonly string[],
  other: string
): string | undefined {
  return ids.includes("other") && other.length < 2
    ? "Please type the payment method you would like to use."
    : undefined;
}

/** "Bank transfer, PayPal" (short) or "Bank transfer (SEPA / IBAN), PayPal" (full). */
export function describePayment(
  ids: readonly string[],
  short = false,
  other = ""
): string {
  return (ids ?? [])
    .map((id) => {
      if (id === "other") return other ? `Other: ${other}` : "Other";
      const method = PAYMENT_METHODS.find((m) => m.id === id);
      return method ? (short ? method.short : method.label) : id;
    })
    .join(", ");
}
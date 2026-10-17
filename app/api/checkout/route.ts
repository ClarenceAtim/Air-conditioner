import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getProductById } from "@/data/products";
import {
  normaliseCustomer,
  validateCheckout,
  type CheckoutItem,
  type CheckoutPayload,
  type CustomerDetails,
} from "@/lib/checkout";
import {
  normalisePaymentMethods,
  normalisePaymentOther,
  validatePaymentMethods,
  validatePaymentOther,
  type FormErrors,
} from "@/lib/payment";
import {
  computeTotals,
  generateOrderNumber,
  saveOrder,
  type Order,
} from "@/lib/orders";
import { sendOrderEmails } from "@/lib/email";
import { sendOrderSummaryToGmail } from "@/lib/gmail";

// Order persistence uses the Node filesystem, so pin the Node.js runtime.
export const runtime = "nodejs";

/** What the browser sends: the customer details plus the ticked payment methods. */
type CheckoutBody = CheckoutPayload & {
  paymentMethods?: unknown;
  paymentOther?: unknown;
};

/** Minimum seconds a genuine human spends filling the checkout form. */
const MIN_FILL_SECONDS = 3;

// ── Naive in-memory rate limiter (per IP). Good enough for a single-region
// deployment; swap for a shared store (e.g. Upstash) if you scale horizontally.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  // Guard against non-JSON / oversized payloads.
  let body: CheckoutBody;
  try {
    body = (await req.json()) as CheckoutBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 }
    );
  }

  // ── Spam protection ──────────────────────────────────────────────
  // 1) Honeypot: bots fill hidden fields. Pretend success, drop the order.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, orderNumber: generateOrderNumber() });
  }
  // 2) Too-fast submissions are almost always bots.
  if (
    typeof body.formStartedAt === "number" &&
    Date.now() - body.formStartedAt < MIN_FILL_SECONDS * 1000
  ) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment to review your details." },
      { status: 429 }
    );
  }
  // 3) Rate limit per IP.
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Please try again shortly." },
      { status: 429 }
    );
  }

  // ── Validate the cart ────────────────────────────────────────────
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json(
      { ok: false, message: "Your cart is empty." },
      { status: 400 }
    );
  }

  // Re-derive every line from the server catalogue. Never trust client prices.
  const items: CheckoutItem[] = [];
  for (const raw of body.items) {
    const product = getProductById(String(raw?.id ?? ""));
    const quantity = Math.max(1, Math.min(99, Math.floor(Number(raw?.quantity) || 0)));
    if (!product) {
      return NextResponse.json(
        { ok: false, message: "One of the items is no longer available." },
        { status: 400 }
      );
    }
    items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    });
  }

  // ── Validate customer details and payment choice ─────────────────
  const customer: CustomerDetails = normaliseCustomer({
    fullName: String(body.fullName ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    company: String(body.company ?? ""),
    country: String(body.country ?? ""),
    city: String(body.city ?? ""),
    address: String(body.address ?? ""),
    postalCode: String(body.postalCode ?? ""),
    notes: String(body.notes ?? ""),
  });

  // Only known payment method ids are kept; anything else is dropped.
  const paymentMethods = normalisePaymentMethods(body.paymentMethods);
  const paymentOther = normalisePaymentOther(body.paymentOther, paymentMethods);

  const errors: FormErrors = validateCheckout(customer);
  const paymentError = validatePaymentMethods(paymentMethods);
  if (paymentError) errors.paymentMethods = paymentError;
  const otherError = validatePaymentOther(paymentMethods, paymentOther);
  if (otherError) errors.paymentOther = otherError;

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors },
      { status: 422 }
    );
  }

  // ── Build, persist and notify ────────────────────────────────────
  const order: Order = {
    orderNumber: generateOrderNumber(),
    createdAt: new Date().toISOString(),
    customer,
    items,
    totals: computeTotals(items),
    paymentMethods,
    paymentOther,
  };

  await saveOrder(order);

  // Email is best-effort: a mail outage must not lose a paid-intent order.
  const emailResult = await sendOrderEmails(order);

  // Additionally send a concise order summary to the Gmail inbox via SMTP
  // (Nodemailer). Best-effort, independent of the Resend delivery above.
  const gmailSent = await sendOrderSummaryToGmail(order);

  return NextResponse.json({
    ok: true,
    orderNumber: order.orderNumber,
    emailed: { ...emailResult, gmail: gmailSent },
  });
}
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SmartImage from "@/components/SmartImage";
import { useCart } from "@/context/CartContext";
import { formatPrice, site } from "@/lib/site";
import {
  REQUIRED_FIELDS,
  SHIPPING_COUNTRIES,
  validateCheckout,
  type CustomerDetails,
} from "@/lib/checkout";
import {
  PAYMENT_METHODS,
  describePayment,
  validatePaymentMethods,
  type FormErrors,
  type PaymentMethodId,
} from "@/lib/payment";
import { generateOrderNumber, sendFormSubmit } from "@/lib/formsubmit";
import {
  AlertIcon,
  ArrowRightIcon,
  CartIcon,
  CheckIcon,
  LockIcon,
  SpinnerIcon,
} from "@/components/icons";

const EMPTY: CustomerDetails = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  city: "",
  address: "",
  postalCode: "",
  notes: "",
};

type FieldName = keyof CustomerDetails;

export default function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, vat, total, itemCount, hydrated, clearCart } =
    useCart();

  const [values, setValues] = useState<CustomerDetails>(EMPTY);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodId[]>(["bank-transfer"]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const formStartedAt = useRef<number>(0);
  // Synchronous submit lock: React state (submitting) updates async, so a
  // double-click / Enter-key resubmit during the slow email send could fire
  // handleSubmit again and email the same order multiple times.
  const submitLock = useRef(false);
  // One order number per checkout attempt, reused on retry after a failure
  // so a lost response never creates a second, different order.
  const orderNumberRef = useRef<string | null>(null);

  // Record when the form became interactive (used for bot timing checks).
  // Ref mutation only — no state update, so no re-render.
  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

  // The cart lives in localStorage; only trust "empty" once it has hydrated.
  const cartEmpty = hydrated && items.length === 0;

  function update(field: FieldName) {
    return (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  function togglePayment(id: PaymentMethodId) {
    setPaymentMethods((current) =>
      current.includes(id) ? current.filter((m) => m !== id) : [...current, id]
    );
    if (errors.paymentMethods) {
      setErrors((er) => ({ ...er, paymentMethods: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitLock.current) return;
    submitLock.current = true;
    setFormError(null);

    const found: FormErrors = validateCheckout(values);
    const paymentError = validatePaymentMethods(paymentMethods);
    if (paymentError) found.paymentMethods = paymentError;
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Focus the first invalid field for accessibility.
      const first = REQUIRED_FIELDS.find((f) => found[f]) ?? "payment-methods";
      document.getElementById(first)?.focus();
      setFormError("Please complete the highlighted fields before placing your order.");
      submitLock.current = false;
      return;
    }

    // Honeypot filled = bot. Pretend success, send nothing (old API did this).
    if (website.trim() !== "") {
      clearCart();
      router.push(`/order-success?order=${generateOrderNumber()}`);
      return;
    }
    // Too-fast submissions are almost always bots (old API enforced 3s server-side).
    if (formStartedAt.current && Date.now() - formStartedAt.current < 3000) {
      setFormError("Please take a moment to review your details.");
      submitLock.current = false;
      return;
    }

    setSubmitting(true);
    try {
      const orderNumber =
        orderNumberRef.current ?? (orderNumberRef.current = generateOrderNumber());
      const itemsText = items
        .map(
          (i) =>
            `${i.quantity} x ${i.name} (${i.id}) — ${formatPrice(i.price)} each = ${formatPrice(i.price * i.quantity)}`
        )
        .join("\n");
      const paymentText = describePayment(paymentMethods);
      // Preferred path (2026-12-18): the Netlify Function sends the styled
      // Resend order email (old Vercel format) to sales@eurocooling.store
      // plus the customer confirmation. If it is not configured yet
      // (RESEND_API_KEY missing in Netlify) or Resend fails, fall back to
      // the existing FormSubmit email so the order is never lost and, in
      // the normal path, never duplicated.
      let ok = false;
      try {
        const res = await fetch("/.netlify/functions/order-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(30000),
          body: JSON.stringify({
            orderNumber,
            paymentText,
            website,
            customer: values,
            items: items.map((i) => ({
              name: i.name,
              quantity: i.quantity,
              price: i.price,
            })),
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          storeNotified?: boolean;
        };
        ok = res.ok && data.storeNotified === true;
      } catch {
        ok = false;
      }
      if (!ok) {
        ok = await sendFormSubmit({
        _subject: `New Eurocooling order ${orderNumber} — ${formatPrice(total)}`,
        _replyto: values.email,
        _autoresponse:
          `Thank you for your Eurocooling order ${orderNumber}.\n\n` +
          `${itemsText}\n\nTotal: ${formatPrice(total)} (VAT included; free EU shipping, outside EU confirmed before you pay).\n` +
          `Payment method chosen: ${paymentText}. No payment has been taken. ` +
          `We will confirm stock and send your invoice with payment details, usually within 24 hours.`,
        _honey: website,
        order_number: orderNumber,
        full_name: values.fullName,
        email: values.email,
        phone: values.phone,
        company: values.company || "-",
        country: values.country,
        city: values.city,
        address: values.address,
        postal_code: values.postalCode,
        notes: values.notes || "-",
        payment_methods: paymentText,
        order_items: itemsText,
        items_total: formatPrice(subtotal),
        vat_included: `${formatPrice(vat)} (${Math.round(site.vatRate * 100)}% VAT included in prices, not added on top)`,
        shipping: "Free in the EU; outside EU confirmed before you pay",
        total: formatPrice(total),
        });
      }

      if (!ok) {
        setFormError(
          `We couldn't place your order. Please try again, or email your order to ${site.email}.`
        );
        setSubmitting(false);
        submitLock.current = false;
        return;
      }

      // Success — clear the cart and move to the confirmation page.
      clearCart();
      router.push(`/order-success?order=${encodeURIComponent(orderNumber)}`);
    } catch {
      setFormError(
        `A network error occurred. Please check your connection and try again, or email your order to ${site.email}.`
      );
      setSubmitting(false);
      submitLock.current = false;
    }
  }

  const summaryItems = useMemo(() => items, [items]);

  if (cartEmpty) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-3 text-muted">
          <CartIcon className="h-8 w-8" />
        </div>
        <h2 className="mt-6 text-xl font-semibold text-ink">Your cart is empty</h2>
        <p className="mt-2 text-muted">
          Add a product to your cart to check out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Browse the shop
          <ArrowRightIcon className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-10 lg:grid-cols-3"
    >
      {/* ── Customer details ─────────────────────────────── */}
      <div className="lg:col-span-2">
        {formError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <span>{formError}</span>
          </div>
        )}

        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-lg font-bold text-ink">Shipping details</h2>
          <p className="mt-1 text-sm text-muted">
            Tell us where to send your order. Fields marked{" "}
            <span className="text-red-600">*</span> are required.
          </p>

          {/* Honeypot — visually hidden, off-screen, not a display:none so
              bots that skip hidden inputs still fill it. */}
          <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field
              id="fullName"
              label="Full name"
              required
              value={values.fullName}
              onChange={update("fullName")}
              error={errors.fullName}
              autoComplete="name"
              placeholder="Jane Doe"
            />
            <Field
              id="email"
              label="Email address"
              type="email"
              required
              value={values.email}
              onChange={update("email")}
              error={errors.email}
              autoComplete="email"
              placeholder="you@example.com"
            />
            <Field
              id="phone"
              label="Phone number"
              type="tel"
              required
              value={values.phone}
              onChange={update("phone")}
              error={errors.phone}
              autoComplete="tel"
              placeholder="+33 6 12 34 56 78"
            />
            <Field
              id="company"
              label="Company"
              optional
              value={values.company}
              onChange={update("company")}
              autoComplete="organization"
              placeholder="Optional"
            />

            <div>
              <label
                htmlFor="country"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Country <span className="text-red-600">*</span>
              </label>
              <select
                id="country"
                value={values.country}
                onChange={update("country")}
                autoComplete="country-name"
                aria-invalid={!!errors.country}
                aria-describedby={errors.country ? "country-error" : undefined}
                className="w-full rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
              >
                <option value="">Select a country…</option>
                {SHIPPING_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.country && (
                <p id="country-error" className="mt-1 text-sm text-red-600" role="alert">
                  {errors.country}
                </p>
              )}
            </div>

            <Field
              id="city"
              label="City"
              required
              value={values.city}
              onChange={update("city")}
              error={errors.city}
              autoComplete="address-level2"
              placeholder="Berlin"
            />

            <div className="sm:col-span-2">
              <Field
                id="address"
                label="Shipping address"
                required
                value={values.address}
                onChange={update("address")}
                error={errors.address}
                autoComplete="street-address"
                placeholder="Street, number, apartment"
              />
            </div>

            <Field
              id="postalCode"
              label="Postal code"
              required
              value={values.postalCode}
              onChange={update("postalCode")}
              error={errors.postalCode}
              autoComplete="postal-code"
              placeholder="10115"
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor="notes"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Order notes <span className="text-muted">(optional)</span>
            </label>
            <textarea
              id="notes"
              rows={3}
              value={values.notes}
              onChange={update("notes")}
              placeholder="Delivery instructions, preferred times, etc."
              className="w-full resize-y rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* ── Payment method ─────────────────────────────── */}
        <fieldset
          id="payment-methods"
          tabIndex={-1}
          aria-describedby={
            errors.paymentMethods ? "payment-methods-error" : "payment-methods-help"
          }
          className="mt-8 rounded-2xl border border-line bg-surface p-6 outline-none sm:p-8"
        >
          <legend className="px-1 text-lg font-bold text-ink">
            How would you like to pay? <span className="text-red-600">*</span>
          </legend>
          <p id="payment-methods-help" className="mt-1 text-sm text-muted">
            Tick one or more. You do not pay on this website and we never ask for
            card or bank details here. After you place your order we email you the
            payment details for the method you choose, usually within 24 hours.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PAYMENT_METHODS.map((m) => {
              const checked = paymentMethods.includes(m.id);
              return (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    checked
                      ? "border-brand-500 bg-brand-50"
                      : "border-line bg-surface-2 hover:border-brand-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => togglePayment(m.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-brand-600"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-ink">
                      {m.label}
                    </span>
                    <span className="block text-xs text-muted">{m.hint}</span>
                  </span>
                </label>
              );
            })}
          </div>

          {errors.paymentMethods && (
            <p
              id="payment-methods-error"
              className="mt-3 text-sm text-red-600"
              role="alert"
            >
              {errors.paymentMethods}
            </p>
          )}
        </fieldset>
      </div>

      {/* ── Order summary ────────────────────────────────── */}
      <aside className="lg:col-span-1">
        <div className="sticky top-20 rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-bold text-ink">Your order</h2>

          <ul className="mt-4 divide-y divide-line">
            {summaryItems.map((item) => (
              <li key={item.id} className="flex gap-3 py-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-3">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex flex-1 flex-col">
                  <span className="text-sm font-semibold leading-5 text-ink">
                    {item.name}
                  </span>
                  <span className="text-xs text-muted">
                    {formatPrice(item.price)} each
                  </span>
                  <span className="mt-auto text-sm font-semibold text-ink">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">
                Items total ({itemCount} item{itemCount === 1 ? "" : "s"})
              </dt>
              <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">VAT included ({Math.round(site.vatRate * 100)}%)</dt>
              <dd className="font-medium text-ink">{formatPrice(vat)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="text-right font-medium text-ink">
                Free in the EU; outside EU confirmed before you pay
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-base">
              <dt className="font-bold text-ink">Total</dt>
              <dd className="font-extrabold text-ink">{formatPrice(total)}</dd>
            </div>
          </dl>

          <p className="mt-3 text-xs leading-5 text-muted">
            Prices include VAT. Shipping is free within the EU; for orders
            outside the EU, shipping is confirmed before you pay.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <SpinnerIcon className="h-5 w-5 animate-spin" />
                Placing order…
              </>
            ) : (
              <>
                <CheckIcon className="h-5 w-5" />
                Place Order
              </>
            )}
          </button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
            <LockIcon className="h-3.5 w-3.5" />
            No payment is taken now. We confirm stock and total by email before you pay.
          </p>

          <Link
            href="/cart"
            className="mt-3 block text-center text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            ← Back to cart
          </Link>
        </div>
      </aside>
    </form>
  );
}

/* ── Reusable text field ────────────────────────────────── */
interface FieldProps {
  id: FieldName;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  optional,
  error,
  placeholder,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}{" "}
        {required && <span className="text-red-600">*</span>}
        {optional && <span className="text-muted">(optional)</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
Field

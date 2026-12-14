"use client";

import { useState } from "react";
import { AlertIcon, CheckIcon, SpinnerIcon, StarIcon } from "@/components/icons";
import { sendFormSubmit } from "@/lib/formsubmit";
import { site } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Errors {
  name?: string;
  email?: string;
  rating?: string;
  review?: string;
}

interface ReviewFormProps {
  productId: string;
  productName: string;
}

/**
 * Leave-a-review form for product pages. Submissions are emailed to the
 * store inbox for verification — nothing is published automatically.
 */
export default function ReviewForm({ productId, productName }: ReviewFormProps) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    orderNumber: "",
    review: "",
  });
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [formError, setFormError] = useState<string | null>(null);

  function validate(): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!EMAIL_RE.test(values.email))
      next.email = "Please enter a valid email address.";
    if (rating < 1 || rating > 5) next.rating = "Please choose a star rating.";
    if (!values.review.trim()) next.review = "Please write your review.";
    else if (values.review.trim().length < 10)
      next.review = "Your review is a little short (min. 10 characters).";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (website.trim() !== "") {
      setStatus("sent"); // honeypot: pretend success, send nothing
      return;
    }
    setStatus("sending");
    try {
      // Emailed to sales@eurocooling.store for verification — never auto-published.
      const ok = await sendFormSubmit({
        _subject: `Eurocooling review (${rating}/5) for ${productName} — verify before publishing`,
        _replyto: values.email,
        _honey: website,
        name: values.name,
        email: values.email,
        order_number: values.orderNumber || "-",
        rating: `${rating} / 5`,
        review: values.review,
        product: `${productName} (${productId})`,
      });
      if (!ok) {
        setStatus("error");
        setFormError(`Something went wrong. Please try again, or email ${site.email}.`);
        return;
      }
      setStatus("sent");
      setValues({ name: "", email: "", orderNumber: "", review: "" });
      setRating(0);
    } catch {
      setStatus("error");
      setFormError(`A network error occurred. Please try again, or email ${site.email}.`);
    }
  }

  function update(field: keyof typeof values) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field as keyof Errors])
        setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-ink">
          Thank you for your review!
        </h3>
        <p className="mt-2 text-sm text-muted">
          We have received it. Reviews are checked before they appear, so
          yours will show on this page once we have verified it.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-medium text-brand-600 hover:underline"
        >
          Write another review
        </button>
      </div>
    );
  }

  const shownRating = hoverRating || rating;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <h3 className="text-lg font-semibold text-ink">Leave a review</h3>
      <p className="text-sm text-muted">
        Bought this product? Tell other shoppers how it was. Your email
        address is never shown.
      </p>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <span>{formError}</span>
        </div>
      )}

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="review-website">Leave this field empty</label>
        <input
          id="review-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <span className="mb-1.5 block text-sm font-medium text-ink">
          Your rating
        </span>
        <div className="flex gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} out of 5 stars`}
              onClick={() => {
                setRating(star);
                setErrors((er) => ({ ...er, rating: undefined }));
              }}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-0.5"
            >
              <StarIcon
                className={`h-7 w-7 ${
                  star <= shownRating ? "text-amber-400" : "text-slate-300"
                }`}
              />
            </button>
          ))}
        </div>
        {errors.rating && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.rating}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="review-name" className="mb-1.5 block text-sm font-medium text-ink">
          Name
        </label>
        <input
          id="review-name"
          type="text"
          value={values.name}
          onChange={update("name")}
          className="w-full rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
          placeholder="Jane Doe"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "review-name-error" : undefined}
        />
        {errors.name && (
          <p id="review-name-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="review-email" className="mb-1.5 block text-sm font-medium text-ink">
          Email
        </label>
        <input
          id="review-email"
          type="email"
          value={values.email}
          onChange={update("email")}
          className="w-full rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "review-email-error" : undefined}
        />
        {errors.email && (
          <p id="review-email-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="review-order" className="mb-1.5 block text-sm font-medium text-ink">
          Order number <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="review-order"
          type="text"
          value={values.orderNumber}
          onChange={update("orderNumber")}
          className="w-full rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
          placeholder="EC-20261201-XXXXXX"
        />
      </div>

      <div>
        <label htmlFor="review-text" className="mb-1.5 block text-sm font-medium text-ink">
          Your review
        </label>
        <textarea
          id="review-text"
          rows={5}
          value={values.review}
          onChange={update("review")}
          className="w-full resize-y rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-ink outline-none focus:border-brand-500"
          placeholder="How was the product and the delivery?"
          aria-invalid={!!errors.review}
          aria-describedby={errors.review ? "review-text-error" : undefined}
        />
        {errors.review && (
          <p id="review-text-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.review}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <SpinnerIcon className="h-5 w-5 animate-spin" />
            Sending…
          </>
        ) : (
          "Submit Review"
        )}
      </button>
    </form>
  );
}

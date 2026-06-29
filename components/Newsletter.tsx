"use client";

import { useState } from "react";
import { CheckIcon, MailIcon } from "@/components/icons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
    setEmail("");
  }

  return (
    <section
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-cyan-accent px-6 py-12 text-white sm:px-12"
      aria-labelledby="newsletter-heading"
    >
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 id="newsletter-heading" className="text-2xl font-bold sm:text-3xl">
          Stay cool with our newsletter
        </h2>
        <p className="mt-3 text-brand-50">
          Get exclusive deals, seasonal cooling tips and early access to new
          arrivals. No spam — unsubscribe anytime.
        </p>

        {done ? (
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-medium">
            <CheckIcon className="h-5 w-5" />
            You&apos;re subscribed — welcome aboard!
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3">
                <MailIcon className="h-5 w-5 shrink-0 text-muted" />
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent text-ink outline-none placeholder:text-muted"
                  aria-invalid={!!error}
                  aria-describedby={error ? "newsletter-error" : undefined}
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Subscribe
            </button>
          </form>
        )}

        {error && (
          <p
            id="newsletter-error"
            className="mt-3 text-sm font-medium text-white"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

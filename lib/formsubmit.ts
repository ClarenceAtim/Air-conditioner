/**
 * FormSubmit delivery for the GitHub Pages static export (2026-12-14).
 *
 * The personal Vercel team is paused and the owner chose a free-only move,
 * so there is no server: checkout / contact / review POST straight from the
 * browser to FormSubmit's ajax endpoint, which emails sales@eurocooling.store
 * (same pattern as the peptide / epoxy stores). The first submission triggers
 * a FormSubmit "Activate Form" email to that inbox; submissions only deliver
 * after that link is tapped once.
 *
 * Degradation vs the old /api routes: no server-side price re-derivation,
 * no rate limiting, and no Resend customer confirmation (FormSubmit
 * _autoresponse is used instead). Client-side validation and the honeypot
 * are kept. Prices shown/sent are the catalogue prices in the cart; the
 * store still confirms stock and total by email before any payment.
 */

export const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/sales@eurocooling.store";

export type FormSubmitPayload = Record<string, string>;

/** POST to FormSubmit ajax. Resolves true only on a confirmed success reply. */
export async function sendFormSubmit(
  payload: FormSubmitPayload
): Promise<boolean> {
  let res: Response;
  try {
    res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(90000),
      body: JSON.stringify({
        _captcha: "false",
        _url: typeof window !== "undefined" ? window.location.href : "https://www.eurocooling.store/",
        _template: "table",
        ...payload,
      }),
    });
  } catch {
    return false;
  }
  const data = (await res.json().catch(() => ({}))) as {
    success?: string | boolean;
  };
  return res.ok && (data.success === "true" || data.success === true);
}

/**
 * Human-friendly order number, e.g. `EC-20261214-4F9C2A`.
 * Same format as the old server generator in lib/orders.ts (which cannot be
 * imported client-side: it pulls in node:fs).
 */
export function generateOrderNumber(now = new Date()): string {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `EC-${date}-${rand}`;
}

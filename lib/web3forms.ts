/**
 * Web3Forms delivery for the static storefront (2027-01-02).
 *
 * Replaces FormSubmit, whose domain is dead (NXDOMAIN): checkout, contact
 * and review forms POST straight from the browser to Web3Forms, which
 * emails sales@eurocooling.store. The access key below is bound to that
 * inbox; it can only send submissions to it, so it is safe in client code.
 * Free plan: 250 submissions/month, no autoresponder (customer order
 * confirmation email only sends via the Resend Netlify Function when
 * RESEND_API_KEY is configured; the on-site confirmation page always shows).
 */

export const WEB3FORMS_ACCESS_KEY = "bd516b07-27c8-4347-a7b1-414c2461ac60";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type Web3FormsPayload = Record<string, string>;

/** POST to Web3Forms. Resolves true only on a confirmed success reply. */
export async function sendWeb3Forms(
  payload: Web3FormsPayload
): Promise<boolean> {
  let res: Response;
  try {
    res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(30000),
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        from_name: "Eurocooling Store",
        botcheck: "",
        ...payload,
      }),
    });
  } catch {
    return false;
  }
  const data = (await res.json().catch(() => ({}))) as {
    success?: boolean;
  };
  return res.ok && data.success === true;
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

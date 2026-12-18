/**
 * Styled order emails via Resend, restored on Netlify (2026-12-18).
 *
 * The site is a static export on free Netlify (personal Vercel paused), so
 * checkout used to POST straight to FormSubmit, which sends a plain table
 * email. This function brings back the old Vercel-era Resend format from
 * lib/email.ts: blue Eurocooling header, "New order received", payment
 * method box, customer details, items table and VAT-inclusive totals,
 * reply-to set to the customer, plus the styled customer confirmation.
 *
 * Required Netlify environment variable: RESEND_API_KEY.
 * Optional: ORDER_FROM_EMAIL (default "Eurocooling <sales@eurocooling.store>"),
 *           ORDER_NOTIFICATION_EMAIL (default sales@eurocooling.store).
 *
 * If RESEND_API_KEY is missing or Resend fails, this returns a non-200 and
 * the checkout falls back to the existing FormSubmit email, so an order is
 * never lost and never duplicated in the normal path.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const VAT_RATE = 0.2;

const fmt = (v) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(v);

const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const clean = (v, max = 300) => String(v ?? "").trim().slice(0, max);

function shell(title, inner) {
  return `<!doctype html><html><body style="margin:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" style="width:100%;background:#f8fafc;padding:24px 0;">
      <tr><td align="center">
        <table role="presentation" style="width:600px;max-width:92%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr><td style="background:linear-gradient(135deg,#2563eb,#06b6d4);padding:24px 28px;">
            <div style="color:#ffffff;font-size:20px;font-weight:800;">Eurocooling</div>
            <div style="color:#dbeafe;font-size:13px;margin-top:2px;">${esc(title)}</div>
          </td></tr>
          <tr><td style="padding:28px;">${inner}</td></tr>
          <tr><td style="padding:18px 28px;background:#f1f5f9;color:#64748b;font-size:12px;">
            Eurocooling · Air conditioners and heat pumps, shipped worldwide
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>`;
}

function itemsTable(items, subtotal, vat, total) {
  const rows = items
    .map(
      (i) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${esc(i.name)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:center;color:#0f172a;">${i.quantity}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;color:#0f172a;">${fmt(i.price)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;color:#0f172a;font-weight:600;">${fmt(i.price * i.quantity)}</td>
        </tr>`
    )
    .join("");
  return `
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <thead><tr>
        <th style="text-align:left;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Product</th>
        <th style="text-align:center;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Qty</th>
        <th style="text-align:right;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Unit</th>
        <th style="text-align:right;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Total</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <table style="width:100%;margin-top:8px;font-size:14px;">
      <tr><td style="padding:4px 12px;color:#64748b;">Items total (incl. VAT)</td><td style="padding:4px 12px;text-align:right;color:#0f172a;">${fmt(subtotal)}</td></tr>
      <tr><td style="padding:4px 12px;color:#64748b;">VAT included (${Math.round(VAT_RATE * 100)}%)</td><td style="padding:4px 12px;text-align:right;color:#0f172a;">${fmt(vat)}</td></tr>
      <tr><td style="padding:4px 12px;color:#64748b;">Shipping</td><td style="padding:4px 12px;text-align:right;color:#64748b;">Free within EU; outside EU confirmed before payment</td></tr>
      <tr><td style="padding:10px 12px;font-weight:700;color:#0f172a;border-top:2px solid #e2e8f0;">Total</td><td style="padding:10px 12px;text-align:right;font-weight:800;color:#0f172a;border-top:2px solid #e2e8f0;">${fmt(total)}</td></tr>
    </table>`;
}

function storeHtml(o) {
  const c = o.customer;
  const detail = (label, value) =>
    value
      ? `<tr><td style="padding:4px 0;color:#64748b;width:150px;">${label}</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(value)}</td></tr>`
      : "";
  return shell(
    `New order ${o.orderNumber}`,
    `
      <h1 style="margin:0 0 4px;font-size:20px;color:#0f172a;">New order received 🎉</h1>
      <p style="margin:0 0 20px;color:#64748b;font-size:14px;">Order <strong>${esc(o.orderNumber)}</strong> · ${new Date().toUTCString()}</p>
      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Customer would like to pay by</h2>
      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px 16px;margin-bottom:22px;color:#0f172a;font-size:15px;font-weight:700;line-height:1.6;">
        ${esc(o.paymentText || "Not specified")}
        <div style="color:#64748b;font-size:12px;font-weight:400;margin-top:6px;">
          Reply to this email with the payment details for the method(s) above. Your reply goes straight to the customer.
        </div>
      </div>
      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Customer</h2>
      <table style="width:100%;font-size:14px;margin-bottom:22px;">
        ${detail("Full name", c.fullName)}
        ${detail("Email", c.email)}
        ${detail("Phone", c.phone)}
        ${detail("Company", c.company)}
        ${detail("Country", c.country)}
        ${detail("City", c.city)}
        ${detail("Address", c.address)}
        ${detail("Postal code", c.postalCode)}
        ${detail("Order notes", c.notes)}
      </table>
      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Items</h2>
      ${itemsTable(o.items, o.subtotal, o.vat, o.total)}
    `
  );
}

function customerHtml(o) {
  const c = o.customer;
  return shell(
    `Order confirmation ${o.orderNumber}`,
    `
      <h1 style="margin:0 0 4px;font-size:22px;color:#0f172a;">Thank you for your order, ${esc(c.fullName.split(" ")[0] || "there")}! 🧊</h1>
      <p style="margin:0 0 20px;color:#64748b;font-size:14px;">
        We've received your order <strong>${esc(o.orderNumber)}</strong> and our team will confirm availability, the shipping cost
        and your payment details within 24 hours.
      </p>
      ${
        o.paymentText
          ? `<p style="margin:0 0 20px;color:#0f172a;font-size:14px;">
        You chose to pay by: <strong>${esc(o.paymentText)}</strong>. We will email you
        the payment details for this method. Please do not send any payment
        until you have received them from us.
      </p>`
          : ""
      }
      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Your order</h2>
      ${itemsTable(o.items, o.subtotal, o.vat, o.total)}
      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:22px 0 8px;">Shipping to</h2>
      <p style="margin:0;color:#0f172a;font-size:14px;line-height:1.6;">
        ${esc(c.fullName)}<br/>
        ${esc(c.address)}<br/>
        ${esc(c.city)}, ${esc(c.postalCode)}<br/>
        ${esc(c.country)}<br/>
        ${esc(c.phone)}
      </p>
      <p style="margin:24px 0 0;color:#64748b;font-size:13px;">
        Questions? Just reply to this email and we'll be happy to help.
      </p>
    `
  );
}

async function sendResend(apiKey, { to, subject, html, replyTo, idempotencyKey }) {
  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      // Same order retried = same key = Resend sends only once.
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify({
      from: process.env.ORDER_FROM_EMAIL || "Eurocooling <sales@eurocooling.store>",
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend responded ${res.status}: ${detail.slice(0, 300)}`);
  }
}

const json = (status, body) => ({
  statusCode: status,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export async function handler(event) {
  if (event.httpMethod !== "POST") return json(405, { ok: false, error: "method" });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Checkout falls back to FormSubmit until the key is added in Netlify.
    return json(503, { ok: false, error: "resend-not-configured" });
  }

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { ok: false, error: "bad-json" });
  }

  // Honeypot filled = bot. Pretend success, send nothing.
  if (clean(data.website)) return json(200, { ok: true, storeNotified: true, customerNotified: false });

  const customer = {
    fullName: clean(data.customer?.fullName, 120),
    email: clean(data.customer?.email, 200),
    phone: clean(data.customer?.phone, 60),
    company: clean(data.customer?.company, 160),
    country: clean(data.customer?.country, 80),
    city: clean(data.customer?.city, 120),
    address: clean(data.customer?.address, 300),
    postalCode: clean(data.customer?.postalCode, 40),
    notes: clean(data.customer?.notes, 1000),
  };
  const orderNumber = clean(data.orderNumber, 40);
  const paymentText = clean(data.paymentText, 200);
  const items = (Array.isArray(data.items) ? data.items : [])
    .slice(0, 50)
    .map((i) => ({
      name: clean(i?.name, 300),
      quantity: Math.max(1, Math.min(999, Math.floor(Number(i?.quantity) || 0))),
      price: Number(i?.price),
    }))
    .filter((i) => i.name && Number.isFinite(i.price) && i.price >= 0);

  if (
    !orderNumber ||
    !customer.fullName ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
    items.length === 0
  ) {
    return json(400, { ok: false, error: "invalid-order" });
  }

  // Same totals logic as the cart: prices are VAT-inclusive, total = subtotal.
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const vat = subtotal - subtotal / (1 + VAT_RATE);
  const total = subtotal;
  const order = { orderNumber, customer, paymentText, items, subtotal, vat, total };
  const storeInbox = process.env.ORDER_NOTIFICATION_EMAIL || "sales@eurocooling.store";

  let storeNotified = false;
  let customerNotified = false;
  try {
    await sendResend(apiKey, {
      to: storeInbox,
      subject: `🧊 New order ${orderNumber} — ${fmt(total)} — pay by: ${paymentText || "not chosen"}`,
      html: storeHtml(order),
      replyTo: customer.email,
      idempotencyKey: `eurocooling-store-${orderNumber}`,
    });
    storeNotified = true;
  } catch (err) {
    console.error("[order-email] store notification failed:", err.message);
    // Non-200 makes checkout fall back to FormSubmit so the order is not lost.
    return json(502, { ok: false, storeNotified: false, error: "store-email-failed" });
  }

  try {
    await sendResend(apiKey, {
      to: customer.email,
      subject: `Your Eurocooling order ${orderNumber}`,
      html: customerHtml(order),
      replyTo: storeInbox,
      idempotencyKey: `eurocooling-customer-${orderNumber}`,
    });
    customerNotified = true;
  } catch (err) {
    console.error("[order-email] customer confirmation failed:", err.message);
  }

  return json(200, { ok: true, storeNotified, customerNotified });
}

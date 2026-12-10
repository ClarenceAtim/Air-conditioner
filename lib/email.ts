import { formatPrice, site } from "@/lib/site";
import type { Order } from "@/lib/orders";
import { gmailConfigured, sendViaGmail } from "@/lib/gmail";
import { describePayment } from "@/lib/payment";

/**
 * Transactional email via the Resend HTTP API (https://resend.com/docs).
 * We call the REST endpoint with `fetch` rather than the SDK so there is no
 * extra dependency to install or bundle.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

function storeInbox(): string {
  return process.env.ORDER_NOTIFICATION_EMAIL || site.orderEmail;
}

function fromAddress(): string {
  return (
    process.env.ORDER_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`
  );
}

interface SendArgs {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

async function sendEmail({ to, subject, html, replyTo }: SendArgs): Promise<void> {
  // Prefer Resend when it is configured so mail sends from the store domain;
  // otherwise fall back to Gmail SMTP.
  if (gmailConfigured() && !process.env.RESEND_API_KEY) {
    await sendViaGmail({ to, subject, html, replyTo });
    return;
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // No key configured — skip silently so checkout still succeeds in dev.
    console.warn("[email] RESEND_API_KEY not set — skipping email to", to);
    return;
  }

  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend responded ${res.status}: ${detail}`);
  }
}

/** Escape user-supplied text before embedding it in HTML emails. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function itemRows(order: Order): string {
  return order.items
    .map(
      (i) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${esc(
            i.name
          )}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:center;color:#0f172a;">${i.quantity}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;color:#0f172a;">${formatPrice(
            i.price
          )}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;color:#0f172a;font-weight:600;">${formatPrice(
            i.price * i.quantity
          )}</td>
        </tr>`
    )
    .join("");
}

function totalsBlock(order: Order): string {
  const { subtotal, vat, total } = order.totals;
  return `
    <table style="width:100%;margin-top:8px;font-size:14px;">
      <tr><td style="padding:4px 12px;color:#64748b;">Items total (incl. VAT)</td><td style="padding:4px 12px;text-align:right;color:#0f172a;">${formatPrice(
        subtotal
      )}</td></tr>
      <tr><td style="padding:4px 12px;color:#64748b;">VAT included (${Math.round(
        site.vatRate * 100
      )}%)</td><td style="padding:4px 12px;text-align:right;color:#0f172a;">${formatPrice(
    vat
  )}</td></tr>
      <tr><td style="padding:4px 12px;color:#64748b;">Shipping</td><td style="padding:4px 12px;text-align:right;color:#64748b;">Free within EU; outside EU confirmed before payment</td></tr>
      <tr><td style="padding:10px 12px;font-weight:700;color:#0f172a;border-top:2px solid #e2e8f0;">Total</td><td style="padding:10px 12px;text-align:right;font-weight:800;color:#0f172a;border-top:2px solid #e2e8f0;">${formatPrice(
        total
      )}</td></tr>
    </table>`;
}

function shell(title: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" style="width:100%;background:#f8fafc;padding:24px 0;">
      <tr><td align="center">
        <table role="presentation" style="width:600px;max-width:92%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr><td style="background:linear-gradient(135deg,#2563eb,#06b6d4);padding:24px 28px;">
            <div style="color:#ffffff;font-size:20px;font-weight:800;">${esc(
              site.name
            )}</div>
            <div style="color:#dbeafe;font-size:13px;margin-top:2px;">${esc(
              title
            )}</div>
          </td></tr>
          <tr><td style="padding:28px;">${inner}</td></tr>
          <tr><td style="padding:18px 28px;background:#f1f5f9;color:#64748b;font-size:12px;">
            ${esc(site.name)} · Air conditioners and heat pumps, shipped worldwide
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>`;
}

function itemsTable(order: Order): string {
  return `
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <thead><tr>
        <th style="text-align:left;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Product</th>
        <th style="text-align:center;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Qty</th>
        <th style="text-align:right;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Unit</th>
        <th style="text-align:right;padding:8px 12px;color:#64748b;font-size:12px;text-transform:uppercase;">Total</th>
      </tr></thead>
      <tbody>${itemRows(order)}</tbody>
    </table>
    ${totalsBlock(order)}`;
}

/** HTML for the store's new-order notification (full customer + order detail). */
function storeNotificationHtml(order: Order): string {
  const c = order.customer;
  const detail = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:4px 0;color:#64748b;width:150px;">${label}</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
          value
        )}</td></tr>`
      : "";

  return shell(
    `New order ${order.orderNumber}`,
    `
      <h1 style="margin:0 0 4px;font-size:20px;color:#0f172a;">New order received 🎉</h1>
      <p style="margin:0 0 20px;color:#64748b;font-size:14px;">Order <strong>${esc(
        order.orderNumber
      )}</strong> · ${new Date(order.createdAt).toUTCString()}</p>

      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Customer would like to pay by</h2>
      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px 16px;margin-bottom:22px;color:#0f172a;font-size:15px;font-weight:700;line-height:1.6;">
        ${esc(describePayment(order.paymentMethods, false, order.paymentOther) || "Not specified")}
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
      ${itemsTable(order)}
    `
  );
}

/** HTML for the customer's order confirmation. */
function customerConfirmationHtml(order: Order): string {
  const c = order.customer;
  const paying = describePayment(order.paymentMethods, false, order.paymentOther);
  return shell(
    `Order confirmation ${order.orderNumber}`,
    `
      <h1 style="margin:0 0 4px;font-size:22px;color:#0f172a;">Thank you for your order, ${esc(
        c.fullName.split(" ")[0] || "there"
      )}! 🧊</h1>
      <p style="margin:0 0 20px;color:#64748b;font-size:14px;">
        We've received your order <strong>${esc(
          order.orderNumber
        )}</strong> and our team will confirm availability, the shipping cost
        and your payment details within 24 hours.
      </p>
      ${
        paying
          ? `<p style="margin:0 0 20px;color:#0f172a;font-size:14px;">
        You chose to pay by: <strong>${esc(paying)}</strong>. We will email you
        the payment details for this method. Please do not send any payment
        until you have received them from us.
      </p>`
          : ""
      }

      <h2 style="font-size:14px;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Your order</h2>
      ${itemsTable(order)}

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

export interface EmailResult {
  storeNotified: boolean;
  customerNotified: boolean;
}

/**
 * Send both order emails. Each is attempted independently so one failing does
 * not suppress the other. Errors are logged and reflected in the result but
 * never thrown — the order is already saved by the time this runs.
 */
export async function sendOrderEmails(order: Order): Promise<EmailResult> {
  const result: EmailResult = { storeNotified: false, customerNotified: false };

  try {
    await sendEmail({
      to: storeInbox(),
      subject: `🧊 New order ${order.orderNumber} — ${formatPrice(
        order.totals.total
      )} — pay by: ${describePayment(order.paymentMethods, true, order.paymentOther) || "not chosen"}`,
      html: storeNotificationHtml(order),
      replyTo: order.customer.email,
    });
    result.storeNotified = true;
  } catch (err) {
    console.error("[email] store notification failed:", err);
  }

  try {
    await sendEmail({
      to: order.customer.email,
      subject: `Your ${site.name} order ${order.orderNumber}`,
      html: customerConfirmationHtml(order),
      replyTo: storeInbox(),
    });
    result.customerNotified = true;
  } catch (err) {
    console.error("[email] customer confirmation failed:", err);
  }

  return result;
}

/** Simple contact-form notification to the store inbox. */
export async function sendContactEmail(input: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  await sendEmail({
    to: storeInbox(),
    subject: `New enquiry from ${input.name}`,
    replyTo: input.email,
    html: shell(
      "New website enquiry",
      `
        <h1 style="margin:0 0 12px;font-size:20px;color:#0f172a;">New enquiry</h1>
        <table style="width:100%;font-size:14px;margin-bottom:16px;">
          <tr><td style="padding:4px 0;color:#64748b;width:120px;">Name</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
            input.name
          )}</td></tr>
          <tr><td style="padding:4px 0;color:#64748b;">Email</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
            input.email
          )}</td></tr>
        </table>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;color:#0f172a;font-size:14px;line-height:1.6;white-space:pre-wrap;">${esc(
          input.message
        )}</div>
      `
    ),
  });
}
/**
 * Product review submitted from a product page. The review is emailed to the
 * store inbox for verification — it is NOT published automatically.
 */
export async function sendReviewEmail(input: {
  name: string;
  email: string;
  productName: string;
  productId: string;
  rating: number;
  orderNumber?: string;
  review: string;
}): Promise<void> {
  const stars = "★".repeat(input.rating) + "☆".repeat(5 - input.rating);
  await sendEmail({
    to: storeInbox(),
    subject: `New review for ${input.productName} — ${input.rating}/5 from ${input.name}`,
    replyTo: input.email,
    html: shell(
      "New product review",
      `
        <h1 style="margin:0 0 12px;font-size:20px;color:#0f172a;">New review — held for verification</h1>
        <table style="width:100%;font-size:14px;margin-bottom:16px;">
          <tr><td style="padding:4px 0;color:#64748b;width:120px;">Product</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
            input.productName
          )} (${esc(input.productId)})</td></tr>
          <tr><td style="padding:4px 0;color:#64748b;">Rating</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${stars} (${input.rating}/5)</td></tr>
          <tr><td style="padding:4px 0;color:#64748b;">Name</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
            input.name
          )}</td></tr>
          <tr><td style="padding:4px 0;color:#64748b;">Email</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
            input.email
          )}</td></tr>
          ${
            input.orderNumber
              ? `<tr><td style="padding:4px 0;color:#64748b;">Order</td><td style="padding:4px 0;color:#0f172a;font-weight:600;">${esc(
                  input.orderNumber
                )}</td></tr>`
              : ""
          }
        </table>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;color:#0f172a;font-size:14px;line-height:1.6;white-space:pre-wrap;">${esc(
          input.review
        )}</div>
        <p style="margin:16px 0 0;font-size:13px;color:#64748b;">This review is NOT published yet. Check the buyer and order first, then add it to the product data if verified.</p>
      `
    ),
  });
}

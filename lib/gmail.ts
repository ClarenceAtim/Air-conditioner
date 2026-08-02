import nodemailer from "nodemailer";
import { formatPrice } from "@/lib/site";
import type { Order } from "@/lib/orders";

/**
 * Order notification via Gmail SMTP (Nodemailer).
 *
 * Credentials are read from the environment — NEVER hardcode them, this repo is
 * public. Gmail SMTP requires a 16-character Google App Password (with 2-Step
 * Verification enabled); a normal account password will be rejected.
 *
 *   GMAIL_USER=eurocoolingstore@gmail.com
 *   GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx   (App Password, not the login password)
 *
 * Best-effort: any failure is logged and swallowed so a mail problem never
 * fails the customer's checkout.
 */
export async function sendOrderSummaryToGmail(order: Order): Promise<boolean> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn(
      "[gmail] GMAIL_USER / GMAIL_APP_PASSWORD not set — skipping Gmail notification"
    );
    return false;
  }

  const to = process.env.ORDER_NOTIFICATION_EMAIL || "eurocoolingstore@gmail.com";

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    const itemCount = order.totals.itemCount;
    const total = formatPrice(order.totals.total);

    const lines = [
      `Order ID: ${order.orderNumber}`,
      `Customer email: ${order.customer.email}`,
      `Items purchased: ${itemCount}`,
      `Total price: ${total}`,
    ];

    await transporter.sendMail({
      from: `EuroCooling Store <${user}>`,
      to,
      replyTo: order.customer.email,
      subject: `New order ${order.orderNumber} — ${itemCount} item${
        itemCount === 1 ? "" : "s"
      }, ${total}`,
      text: lines.join("\n"),
      html: `<h2>New order received</h2><ul>${lines
        .map((l) => `<li>${l}</li>`)
        .join("")}</ul>`,
    });

    return true;
  } catch (err) {
    console.error("[gmail] Failed to send order notification:", err);
    return false;
  }
}

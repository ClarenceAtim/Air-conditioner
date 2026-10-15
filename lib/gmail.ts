import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { site } from "@/lib/site";
import type { Order } from "@/lib/orders";

export const gmailConfigured = (): boolean =>
  !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

let cached: Transporter | null = null;
function transporter(): Transporter {
  if (!cached) {
    cached = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }
  return cached;
}

export interface GmailMessage {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendViaGmail({
  to,
  subject,
  html,
  replyTo,
}: GmailMessage): Promise<void> {
  await transporter().sendMail({
    from: `${site.name} <${process.env.GMAIL_USER}>`,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
}

export async function sendOrderSummaryToGmail(order: Order): Promise<boolean> {
  void order;
  return gmailConfigured();
}
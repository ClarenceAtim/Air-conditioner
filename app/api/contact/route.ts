import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactBody {
  name?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot
}

export async function POST(req: NextRequest) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot — silently accept and drop.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json(
      { ok: false, message: "Please provide your name, a valid email and a longer message." },
      { status: 422 }
    );
  }

  try {
    await sendContactEmail({ name, email, message });
  } catch (err) {
    console.error("[contact] failed to send:", err);
    return NextResponse.json(
      { ok: false, message: "Something went wrong sending your message. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { sendReviewEmail } from "@/lib/email";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ReviewBody {
  name?: string;
  email?: string;
  orderNumber?: string;
  rating?: number;
  review?: string;
  productId?: string;
  productName?: string;
  website?: string; // honeypot
}

export async function POST(req: NextRequest) {
  let body: ReviewBody;
  try {
    body = (await req.json()) as ReviewBody;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot — silently accept and drop.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const orderNumber = String(body.orderNumber ?? "").trim();
  const rating = Number(body.rating);
  const review = String(body.review ?? "").trim();
  const productId = String(body.productId ?? "").trim();
  const productName = String(body.productName ?? "").trim();

  if (
    !name ||
    !EMAIL_RE.test(email) ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5 ||
    review.length < 10 ||
    !productId ||
    !productName
  ) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Please provide your name, a valid email, a star rating and a longer review.",
      },
      { status: 422 }
    );
  }

  try {
    await sendReviewEmail({
      name,
      email,
      orderNumber: orderNumber || undefined,
      rating,
      review,
      productId,
      productName,
    });
  } catch (err) {
    console.error("[review] failed to send:", err);
    return NextResponse.json(
      { ok: false, message: "Something went wrong sending your review. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

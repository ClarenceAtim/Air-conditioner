import { NextResponse, type NextRequest } from "next/server";

// Block traffic from China (owner decision 2026-12-13: no clients from China;
// repeated bot sessions from CN IPs). Vercel sets x-vercel-ip-country from the
// client IP; it cannot be spoofed by the visitor.
export default function proxy(request: NextRequest) {
  if (request.headers.get("x-vercel-ip-country") === "CN") {
    return new NextResponse("This site is not available in your region.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};

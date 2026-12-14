import { ImageResponse } from "next/og";

// Required for output:"export" (GitHub Pages).
export const dynamic = "force-static";
import { site } from "@/lib/site";

// Route segment config + image metadata
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded Open Graph image, generated at build time (no external fetch).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 34,
            fontWeight: 700,
            opacity: 0.95,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "rgba(255,255,255,0.18)",
            }}
          >
            ❄
          </div>
          {site.name}
        </div>

        <div
          style={{
            marginTop: 32,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Beat the Heat. Shop Europe&apos;s Best Cooling Systems.
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            opacity: 0.9,
          }}
        >
          Free EU Shipping · 2-Year Warranty · 30-Day Returns
        </div>
      </div>
    ),
    { ...size }
  );
}

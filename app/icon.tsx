import { ImageResponse } from "next/og";

// Required for output:"export" (GitHub Pages).
export const dynamic = "force-static";

// Branded favicon, generated at build time (snowflake on a cool-blue gradient).
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          color: "white",
          background: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
          borderRadius: 7,
        }}
      >
        ❄
      </div>
    ),
    { ...size }
  );
}

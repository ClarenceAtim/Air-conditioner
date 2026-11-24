import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // DO NOT use Vercel's image optimizer: the Hobby plan's monthly
    // optimization quota is exhausted within days by a 500-product
    // catalogue with 10 srcset widths per image, and the optimizer then
    // returns HTTP 402 for EVERY image, so all product photos show the
    // placeholder. Serve the (already small, locally compressed) originals
    // directly instead — free and fast.
    unoptimized: true,
    // Allow optimised remote images from Unsplash (placeholder product photos).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

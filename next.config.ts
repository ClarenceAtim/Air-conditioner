import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages static export (2026-12-14, personal Vercel team paused,
  // no-paid move). Custom domain eurocooling.store serves from root, so no
  // basePath; the github.io/Air-conditioner preview therefore has broken
  // absolute asset paths until DNS cutover. trailingSlash gives every route
  // a directory index.html that GitHub Pages serves reliably.
  output: "export",
  trailingSlash: true,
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
  // headers() removed: unsupported in static export (image cache headers lost on GitHub Pages).
};

export default nextConfig;

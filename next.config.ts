import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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

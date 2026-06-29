"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { SnowflakeIcon } from "@/components/icons";

/**
 * A drop-in replacement for `next/image` (used in `fill` mode) that shows a
 * branded fallback tile if the remote image fails to load. This guarantees the
 * UI never displays a broken image, even if a placeholder URL is later removed
 * upstream. Swap the URLs in `data/products.ts` for your own photography.
 */
export default function SmartImage({ alt, onError, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-100 via-brand-50 to-cyan-accent/20 text-brand-300"
      >
        <SnowflakeIcon className="h-1/4 w-1/4" />
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...props}
    />
  );
}

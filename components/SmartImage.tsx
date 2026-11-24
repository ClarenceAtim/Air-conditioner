"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { SnowflakeIcon } from "@/components/icons";

/**
 * A drop-in replacement for `next/image` (used in `fill` mode) that shows a
 * branded fallback tile if the image fails to load twice. The first failure
 * retries once (remounting the image) so a transient network hiccup — common
 * on mobile — does not permanently hide a photo that exists.
 */
export default function SmartImage({ alt, onError, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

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
      key={attempt}
      alt={alt}
      onError={(e) => {
        if (attempt === 0) {
          setAttempt(1);
        } else {
          setFailed(true);
          onError?.(e);
        }
      }}
      {...props}
    />
  );
}

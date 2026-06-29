"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  /** Tailwind classes applied to the wrapping element. */
  className?: string;
  y?: number;
}

/**
 * Subtle fade-and-rise on scroll into view. Honours prefers-reduced-motion
 * automatically because Framer Motion respects the media query, and the
 * global CSS also neutralises transitions for those users.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

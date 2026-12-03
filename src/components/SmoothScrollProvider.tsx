"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Wraps the application with Framer Motion reduced-motion awareness and
 * Apple-calibrated default spring/bezier transition settings.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 20,
      }}
    >
      {children}
    </MotionConfig>
  );
}

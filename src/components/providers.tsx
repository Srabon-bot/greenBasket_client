"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { Toaster } from "sonner";
import type { ReactNode } from "react";

/**
 * Motion is lazy-loaded (domAnimation only) and honours the user's
 * reduced-motion preference globally. Toasts are themed via CSS variables
 * in globals.css so they follow the Bazar Raat night/morning tokens.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--primary)",
            color: "var(--on-primary)",
            border: "2px solid var(--ink-edge)",
            fontWeight: 700,
          },
        }}
      />
    </LazyMotion>
  );
}

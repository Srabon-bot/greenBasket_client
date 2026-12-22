"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

/**
 * One purposeful scroll reveal: fade + 16px rise, once, 350ms.
 * MotionConfig (providers) disables transform motion for
 * reduced-motion users automatically.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}

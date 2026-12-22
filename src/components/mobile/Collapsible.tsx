"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * Native <details> disclosure tuned per viewport: open on desktop,
 * closed on mobile (≤760px) so the summary label + primary action
 * form a compact sticky bar. Reacts to resize across the breakpoint.
 */
export function Collapsible({
  label,
  className,
  children,
}: {
  label: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const apply = () => {
      if (ref.current) ref.current.open = !media.matches;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <details ref={ref} className={`collapsible${className ? ` ${className}` : ""}`} open>
      <summary className="collapsible-summary">{label}</summary>
      {children}
    </details>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * Progressive disclosure for shop filters: rendered open (desktop and
 * no-JS), closed by script on small screens so products lead the view.
 * The native summary keeps it keyboard-accessible without custom ARIA.
 */
export function FilterDetails({ active, children }: { active: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (window.matchMedia("(max-width: 760px)").matches && ref.current) {
      ref.current.open = false;
    }
  }, []);

  return (
    <details ref={ref} className="filter-details" open>
      <summary className="filter-summary">
        Filters &amp; sort{active ? " · active" : ""}
      </summary>
      {children}
    </details>
  );
}

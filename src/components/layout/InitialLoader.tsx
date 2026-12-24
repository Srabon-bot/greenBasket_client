"use client";

import { useEffect, useState } from "react";
import { ShoppingBasket } from "lucide-react";

/**
 * Branded initial loading screen (brief: professional loading screen for
 * initial website loading). Server-rendered in the root layout so it covers
 * first paint, then fades out on mount. A CSS animation also dismisses it
 * after ~3s if JS is slow, so content is never trapped behind the overlay.
 * The root layout only mounts once per page load, so SPA navigation never
 * re-shows it — per-route skeletons cover those transitions.
 */
export function InitialLoader() {
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const fade = window.setTimeout(() => setLeaving(true), 450);
    const drop = window.setTimeout(() => setGone(true), 900);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(drop);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`initial-loader${leaving ? " leaving" : ""}`}
      role="status"
      aria-label="Loading GreenBasket"
    >
      <div className="initial-loader-card">
        <span className="brand-mark initial-loader-mark" aria-hidden="true">
          <ShoppingBasket size={30} strokeWidth={2.2} />
        </span>
        <p className="initial-loader-word">GreenBasket</p>
        <p className="initial-loader-sub">Smart Grocery Marketplace</p>
        <div className="skel initial-loader-bar" aria-hidden="true" />
        <p className="initial-loader-note">Opening the bazar…</p>
      </div>
      <div className="initial-loader-hem" aria-hidden="true" />
    </div>
  );
}

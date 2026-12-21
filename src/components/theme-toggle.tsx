"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "night" | "light";

/** Night market (default) <-> morning market. Persisted in localStorage;
 *  applied pre-paint by the inline script in the root layout. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("night");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "night");
  }, []);

  function toggle() {
    const next: Theme = theme === "light" ? "night" : "light";
    setTheme(next);
    if (next === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("gb-bazar-theme", next);
    } catch {
      // storage unavailable (private mode) — theme still applies this visit
    }
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to night bazar" : "Switch to morning bazar"}
    >
      {theme === "light" ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}
      <span>{theme === "light" ? "Night bazar" : "Morning bazar"}</span>
    </button>
  );
}

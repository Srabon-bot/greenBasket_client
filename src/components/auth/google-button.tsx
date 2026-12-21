"use client";

import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.53 5.53 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.82Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.09A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.29 14.28a7.2 7.2 0 0 1 0-4.56V6.63H1.28a12 12 0 0 0 0 10.74l4.01-3.09Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.98 11.98 0 0 0 12 0 12 12 0 0 0 1.28 6.63l4.01 3.09C6.23 6.88 8.88 4.77 12 4.77Z" />
    </svg>
  );
}

/**
 * Always rendered (the brief requires the button on login and register).
 * If the Google provider is not configured, Better Auth returns an error
 * which is shown as a toast instead of a fake redirect.
 */
export function GoogleButton({ nextUrl }: { nextUrl?: string | null }) {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: nextUrl || "/dashboard",
      });
      if (result.error) {
        const raw = result.error.message ?? "";
        toast.error("Google sign-in unavailable", {
          description: /not found|not configured|provider/i.test(raw)
            ? "Google sign-in is not configured yet. Use email and password, or ask the site owner."
            : raw || "Google could not sign you in. Try again.",
        });
      }
      // Success: the browser is sent to Google by Better Auth.
    } catch (error) {
      toast.error("Google sign-in failed", {
        description: error instanceof Error ? error.message : "Could not open Google sign-in.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button type="button" className="btn btn-line google-btn" onClick={handleGoogle} disabled={loading}>
      <GoogleMark />
      {loading ? "Opening Google…" : "Continue with Google"}
    </button>
  );
}

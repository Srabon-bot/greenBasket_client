"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim().toLowerCase();
    if (!email) {
      toast.error("Enter the email address on your account.");
      return;
    }
    setLoading(true);
    try {
      const result = await authClient.requestPasswordReset({
        email,
        redirectTo: "/reset-password",
      });
      // Always show the same message whether or not the account exists.
      if (result.error && !/not found/i.test(result.error.message ?? "")) {
        toast.error("Could not request a reset", { description: result.error.message });
        return;
      }
      setSent(true);
    } catch (error) {
      toast.error("Reset request failed", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>Forgot your password?</h1>
      <p className="muted auth-sub">
        Enter your account email and we will send a link to set a new password.
      </p>

      {sent ? (
        <div className="notice" role="status">
          If an account exists for that email, a password reset link has been sent.
          Check your inbox (and spam folder).
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="field">
            <label htmlFor="forgot-email">Email</label>
            <input id="forgot-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
          </div>
          <button type="submit" className="btn btn-solid auth-submit" disabled={loading}>
            {loading ? "Sending…" : "Send reset link"}
          </button>
        </form>
      )}

      <p className="auth-foot">
        Remembered it? <Link href="/login" className="auth-link">Back to login</Link>
      </p>
    </div>
  );
}

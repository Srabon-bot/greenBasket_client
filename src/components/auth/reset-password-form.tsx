"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const lengthOk = password.length >= 6;
  const upperOk = /[A-Z]/.test(password);
  const lowerOk = /[a-z]/.test(password);
  const allOk = lengthOk && upperOk && lowerOk;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) {
      toast.error("This reset link is missing its token. Request a new one.");
      return;
    }
    if (!allOk) {
      toast.error("Password does not meet the rules.");
      return;
    }
    setLoading(true);
    try {
      const result = await authClient.resetPassword({ newPassword: password, token });
      if (result.error) {
        toast.error("Could not reset password", {
          description: result.error.message || "The link may have expired. Request a new one.",
        });
        return;
      }
      toast.success("Password updated", { description: "Log in with your new password." });
      router.push("/login");
    } catch (error) {
      toast.error("Reset failed", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>Set a new password</h1>
      <p className="muted auth-sub">Choose a password you have not used before.</p>

      {!token ? (
        <div className="notice" role="alert">
          This link is missing its reset token.{" "}
          <Link href="/forgot-password" className="auth-link">Request a new link</Link>.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="field">
            <label htmlFor="reset-password">New password</label>
            <input
              id="reset-password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-describedby="reset-rules"
            />
            <ul id="reset-rules" className="rules">
              <li className={lengthOk ? "ok" : ""}>At least 6 characters</li>
              <li className={upperOk ? "ok" : ""}>One uppercase letter (A–Z)</li>
              <li className={lowerOk ? "ok" : ""}>One lowercase letter (a–z)</li>
            </ul>
          </div>
          <button type="submit" className="btn btn-solid auth-submit" disabled={loading || !allOk}>
            {loading ? "Saving…" : "Update password"}
          </button>
        </form>
      )}

      <p className="auth-foot">
        <Link href="/login" className="auth-link">Back to login</Link>
      </p>
    </div>
  );
}

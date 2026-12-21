"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { safeNextPath } from "@/lib/next-path";
import { GoogleButton } from "./google-button";

export function LoginForm() {
  const searchParams = useSearchParams();
  const nextUrl = safeNextPath(searchParams.get("next"));
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    if (!email || !password) {
      toast.error("Enter both your email and password.");
      return;
    }
    setLoading(true);
    try {
      const result = await signIn.email({ email, password });
      if (result.error) {
        toast.error("Sign in failed", {
          description: result.error.message || "Check your email and password and try again.",
        });
        return;
      }
      toast.success("Welcome back!");
      // Full navigation, not router.push: the server guard must see the new
      // session cookie, which a client-side transition can race.
      window.location.assign(nextUrl || "/dashboard");
    } catch (error) {
      toast.error("Sign in error", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>Welcome back</h1>
      <p className="muted auth-sub">Sign in to shop, track orders and manage your store.</p>

      <GoogleButton nextUrl={nextUrl} />
      <p className="auth-hint">Google creates a customer account by default.</p>

      <div className="divider" aria-hidden="true"><span>or with email</span></div>

      <form onSubmit={handleLogin} className="auth-form" noValidate>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input id="login-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" required placeholder="Your password" />
        </div>
        <div className="auth-row">
          <label className="check">
            <input type="checkbox" name="remember" defaultChecked /> Keep me signed in
          </label>
          <Link href="/forgot-password" className="auth-link">Forgot password?</Link>
        </div>
        <button type="submit" className="btn btn-solid auth-submit" disabled={loading}>
          {loading ? "Signing in…" : "Login"}
        </button>
      </form>

      <p className="auth-foot">
        New to GreenBasket? <Link href="/register" className="auth-link">Create an account</Link>
      </p>
    </div>
  );
}

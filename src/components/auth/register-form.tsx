"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp } from "@/lib/auth-client";
import { GoogleButton } from "./google-button";

type Role = "customer" | "manager";

function ruleChecks(password: string) {
  return {
    length: password.length >= 6,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
  };
}

export function RegisterForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("customer");
  const [loading, setLoading] = useState(false);
  const checks = ruleChecks(password);
  const allRulesOk = checks.length && checks.upper && checks.lower;

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const photo = String(form.get("photo") ?? "").trim();
    const passwordValue = String(form.get("password") ?? "");

    if (!allRulesOk) {
      toast.error("Password does not meet the rules", {
        description: "At least 6 characters, with one uppercase and one lowercase letter.",
      });
      return;
    }
    if (photo && !/^https?:\/\//i.test(photo)) {
      toast.error("Photo URL must start with http:// or https://");
      return;
    }

    setLoading(true);
    try {
      const result = await signUp.email({
        name,
        email,
        password: passwordValue,
        image: photo || undefined,
        // Extra field from the Better Auth config. The API server always
        // re-reads the role from the DB row, so this is routing, not authority.
        role,
      } as Parameters<typeof signUp.email>[0]);
      if (result.error) {
        toast.error("Registration failed", {
          description: result.error.message || "Please check your details and try again.",
        });
        return;
      }
      toast.success("Account created", { description: "Please log in with your new account." });
      router.push("/login");
    } catch (error) {
      toast.error("Registration error", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>Create your account</h1>
      <p className="muted auth-sub">Shop as a customer, or open a storefront as a manager.</p>

      <GoogleButton nextUrl="/dashboard" />
      <p className="auth-hint">Google creates a customer account by default.</p>

      <div className="divider" aria-hidden="true"><span>or with email</span></div>

      <form onSubmit={handleRegister} className="auth-form" noValidate>
        <div className="field">
          <label htmlFor="reg-name">Name</label>
          <input id="reg-name" name="name" required placeholder="Your full name" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="reg-email">Email</label>
          <input id="reg-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="reg-photo">Photo URL <span className="muted">(optional)</span></label>
          <input id="reg-photo" name="photo" type="url" placeholder="https://…/photo.jpg" />
        </div>
        <div className="field">
          <label htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            name="password"
            type="password"
            required
            placeholder="At least 6 characters"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-describedby="password-rules"
          />
          <ul id="password-rules" className="rules">
            <li className={checks.length ? "ok" : ""}>At least 6 characters</li>
            <li className={checks.upper ? "ok" : ""}>One uppercase letter (A–Z)</li>
            <li className={checks.lower ? "ok" : ""}>One lowercase letter (a–z)</li>
          </ul>
        </div>
        <fieldset className="role-field">
          <legend>I am registering as</legend>
          <label className={`role-opt ${role === "customer" ? "on" : ""}`}>
            <input type="radio" name="role" value="customer" checked={role === "customer"} onChange={() => setRole("customer")} />
            Normal User
          </label>
          <label className={`role-opt ${role === "manager" ? "on" : ""}`}>
            <input type="radio" name="role" value="manager" checked={role === "manager"} onChange={() => setRole("manager")} />
            Store Manager
          </label>
        </fieldset>
        <button type="submit" className="btn btn-solid auth-submit" disabled={loading || !allRulesOk}>
          {loading ? "Creating account…" : "Register"}
        </button>
      </form>

      <p className="auth-foot">
        Already have an account? <Link href="/login" className="auth-link">Login</Link>
      </p>
    </div>
  );
}

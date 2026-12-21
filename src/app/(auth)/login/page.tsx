import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="auth-card" aria-busy="true">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}

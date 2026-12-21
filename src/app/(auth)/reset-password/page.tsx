import { Suspense } from "react";
import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="auth-card" aria-busy="true">Loading…</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}

"use client";

import Link from "next/link";

/** Global error boundary: themed, recoverable, never a blank screen. */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page wrap">
      <section className="empty-state" role="alert">
        <p className="sign-kicker">Something slipped at the bazar</p>
        <h1>We couldn't load that page</h1>
        <p className="muted">
          {error.message || "An unexpected error occurred. Your basket and orders are safe."}
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button type="button" className="btn btn-solid" onClick={reset}>
            Try again
          </button>
          <Link href="/" className="btn btn-line">
            Back home
          </Link>
          <Link href="/shop" className="btn btn-line">
            Open the shop
          </Link>
        </div>
      </section>
    </main>
  );
}

import type { ReactNode } from "react";
import { DashNav, type DashNavItem } from "@/components/dashboard/DashNav";

/** Shared dashboard chrome: heading, section nav and the page body. */
export function DashShell({
  title,
  subtitle,
  navTitle,
  items,
  children,
}: {
  title: string;
  subtitle: string;
  navTitle: string;
  items: DashNavItem[];
  children: ReactNode;
}) {
  return (
    <main className="page dash-page dash-page-full">
      <header className="dash-head">
        <p className="sign-kicker">GreenBasket dashboard</p>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
      </header>
      <div className="dash-layout">
        <DashNav items={items} title={navTitle} />
        <div className="dash-body">{children}</div>
      </div>
    </main>
  );
}

/** One stat tile; `hint` adds context under the number. */
export function StatCard({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "good" | "warn" | "bad";
}) {
  return (
    <div className={`stat-card ${tone ? `tone-${tone}` : ""}`}>
      <span className="stat-label">{label}</span>
      <b className="stat-value">{value}</b>
      {hint ? <span className="stat-hint">{hint}</span> : null}
    </div>
  );
}

/** Readable failure panel used when an API call fails (never a blank page). */
export function ApiError({ message, retryHref }: { message: string; retryHref?: string }) {
  return (
    <div className="panel health-bad" role="alert">
      <p style={{ margin: "0 0 6px" }}><b>This section could not load.</b> {message}</p>
      {retryHref ? (
        <p className="muted" style={{ margin: 0 }}>
          <a href={retryHref}>Try again</a>
        </p>
      ) : null}
    </div>
  );
}

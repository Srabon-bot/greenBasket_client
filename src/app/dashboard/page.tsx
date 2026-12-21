import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";

/**
 * Server-authoritative dashboard guard (the proxy only checks a cookie).
 * Roles arrive as a DB-driven claim for routing; each API call is still
 * authorized by the API server.
 */
export default async function DashboardPage() {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect("/login?next=/dashboard");

  const user = session.user as { name?: string; email?: string; role?: string };
  const role = user.role || "customer";

  return (
    <main className="page wrap" style={{ paddingTop: 28 }}>
      <section className="panel">
        <h1 style={{ fontSize: 30, marginBottom: 8 }}>Dashboard</h1>
        <p className="muted" style={{ margin: 0 }}>
          Signed in as <b>{user.name || user.email}</b> · role <b>{role}</b>. Role
          dashboards (customer, store manager, admin) arrive in the next slices.
        </p>
      </section>
    </main>
  );
}

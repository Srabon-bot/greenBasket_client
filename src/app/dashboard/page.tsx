/**
 * Placeholder dashboard landing (Step 1). Role dashboards + guards land
 * in the auth/dashboard slices — this route only proves shell routing.
 */
export default function DashboardPage() {
  return (
    <main className="page wrap" style={{ paddingTop: 28 }}>
      <section className="panel">
        <h1 style={{ fontSize: 30, marginBottom: 8 }}>Dashboard</h1>
        <p className="muted" style={{ margin: 0 }}>
          Role dashboards (customer, store manager, admin) arrive in the next
          slices. Sign-in and role routing land with the auth slice.
        </p>
      </section>
    </main>
  );
}

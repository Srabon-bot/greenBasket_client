import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { AdminOverview } from "@/lib/dashboard-types";
import type { OrderList } from "@/lib/order-types";
import { ApiError, StatCard } from "@/components/dashboard/DashShell";
import { StatBars } from "@/components/dashboard/StatBars";

export default async function AdminOverviewPage() {
  await requireRole("admin", "/dashboard/admin");
  const [overview, orders] = await Promise.all([
    serverGet<AdminOverview>("/admin/overview"),
    serverGet<OrderList>("/admin/orders?limit=5"),
  ]);

  if (!overview.ok) return <ApiError message={overview.error} retryHref="/dashboard/admin" />;
  const s = overview.data;

  return (
    <div className="dash-stack">
      <section aria-labelledby="admin-stats">
        <h2 id="admin-stats">Marketplace at a glance</h2>
        <div className="stat-grid">
          <StatCard label="Total customers" value={s.totalCustomers} />
          <StatCard label="Store managers" value={s.totalManagers} />
          <StatCard label="Stores" value={s.totalStores} />
          <StatCard label="Products" value={s.totalProducts} />
          <StatCard label="Total orders" value={s.totalOrders} />
          <StatCard label="Pending orders" value={s.pendingOrders} tone="warn" />
          <StatCard label="Delivered orders" value={s.deliveredOrders} tone="good" />
          <StatCard label="Total revenue" value={`৳${s.totalRevenue}`} hint="from successful payments" tone="good" />
        </div>
      </section>

      <StatBars
        title="Orders by outcome"
        rows={[
          { label: "Pending", value: s.pendingOrders, tone: "warn" },
          { label: "Delivered", value: s.deliveredOrders, tone: "good" },
          { label: "Cancelled", value: s.cancelledOrders, tone: "bad" },
        ]}
      />

      <section aria-labelledby="admin-recent">
        <div className="section-head">
          <h2 id="admin-recent">Recent orders</h2>
          <Link href="/dashboard/admin/orders" className="auth-link">All orders →</Link>
        </div>
        {!orders.ok ? (
          <ApiError message={orders.error} retryHref="/dashboard/admin" />
        ) : orders.data.items.length === 0 ? (
          <div className="empty-inline">No orders in the marketplace yet.</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Order</th><th>Store</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th></tr>
              </thead>
              <tbody>
                {orders.data.items.map((order) => (
                  <tr key={order.id}>
                    <td><Link href={`/orders/${order.id}`}>{order.orderNumber}</Link></td>
                    <td>{order.storeName ?? "—"}</td>
                    <td>{order.customerName ?? "Customer"}</td>
                    <td>৳{order.total}</td>
                    <td><span className={`chip pay-${order.paymentStatus}`}>{order.paymentStatus}</span></td>
                    <td><span className={`chip status-${order.status}`}>{order.status.replaceAll("_", " ")}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { ManagerOverview } from "@/lib/dashboard-types";
import type { OrderList } from "@/lib/order-types";
import type { Store } from "@/lib/catalog";
import { ApiError, StatCard } from "@/components/dashboard/DashShell";
import { StatBars } from "@/components/dashboard/StatBars";

export default async function ManagerOverviewPage() {
  await requireRole("manager", "/dashboard/manager");

  const [overview, orders, store] = await Promise.all([
    serverGet<ManagerOverview>("/manager/overview"),
    serverGet<OrderList & { hasStore: boolean }>("/manager/orders?limit=5"),
    serverGet<{ hasStore: boolean; store: Store | null }>("/manager/store"),
  ]);

  if (!overview.ok) return <ApiError message={overview.error} retryHref="/dashboard/manager" />;

  const s = overview.data;

  if (!s.hasStore) {
    return (
      <div className="panel notice">
        <b>No store assigned yet.</b> Ask an administrator to assign you a store before you
        can manage products or orders.
      </div>
    );
  }

  return (
    <div className="dash-stack">
      <section aria-labelledby="mgr-stats">
        <h2 id="mgr-stats">Your store at a glance</h2>
        <div className="stat-grid">
          <StatCard label="Total products" value={s.totalProducts} />
          <StatCard label="Available" value={s.availableProducts} tone="good" />
          <StatCard label="Low stock" value={s.lowStockProducts} tone="warn" />
          <StatCard label="Out of stock" value={s.outOfStockProducts} tone="bad" />
          <StatCard label="Total orders" value={s.totalOrders} />
          <StatCard label="Pending orders" value={s.pendingOrders} tone="warn" />
          <StatCard label="Completed orders" value={s.completedOrders} tone="good" />
          <StatCard label="Total sales" value={`৳${s.totalSales}`} hint="delivered, paid orders" />
        </div>
      </section>

      <StatBars
        title="Stock health"
        rows={[
          { label: "Available", value: s.availableProducts, tone: "good" },
          { label: "Low stock", value: s.lowStockProducts, tone: "warn" },
          { label: "Out of stock", value: s.outOfStockProducts, tone: "bad" },
        ]}
      />

      {store.ok && store.data.store ? (
        <section className="panel" aria-labelledby="mgr-store">
          <div className="section-head">
            <h2 id="mgr-store">{store.data.store.name}</h2>
            <Link href="/dashboard/manager/store" className="auth-link">Manage store →</Link>
          </div>
          <p className="muted" style={{ margin: "0 0 4px" }}>
            {[store.data.store.area, store.data.store.address].filter(Boolean).join(" · ") || "Dhaka"}
            {store.data.store.phone ? ` · ${store.data.store.phone}` : ""}
          </p>
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>
            Delivery ৳{store.data.store.deliveryFee ?? 0}
            {store.data.store.freeDeliveryOver != null ? ` (free over ৳${store.data.store.freeDeliveryOver})` : ""}
          </p>
        </section>
      ) : null}

      <section aria-labelledby="mgr-recent">
        <div className="section-head">
          <h2 id="mgr-recent">Recent orders</h2>
          <Link href="/dashboard/manager/orders" className="auth-link">All orders →</Link>
        </div>
        {!orders.ok ? (
          <ApiError message={orders.error} retryHref="/dashboard/manager" />
        ) : orders.data.items.length === 0 ? (
          <div className="empty-inline">
            No orders for this store yet. New orders will appear here.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th></tr>
              </thead>
              <tbody>
                {orders.data.items.map((order) => (
                  <tr key={order.id}>
                    <td><Link href={`/orders/${order.id}`}>{order.orderNumber}</Link></td>
                    <td>{order.customerName ?? "Customer"}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString("en-GB")}</td>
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

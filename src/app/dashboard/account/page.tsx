import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { CustomerOverview } from "@/lib/dashboard-types";
import { ApiError, StatCard } from "@/components/dashboard/DashShell";
import { StatBars } from "@/components/dashboard/StatBars";
import { BuyAgainRail } from "@/components/customer/BuyAgainRail";
import type { BuyAgainItem } from "@/lib/lists-api";

export default async function AccountOverviewPage() {
  await requireRole("customer", "/dashboard/account");
  const overview = await serverGet<CustomerOverview>("/customer/overview");

  if (!overview.ok) return <ApiError message={overview.error} retryHref="/dashboard/account" />;
  const s = overview.data;
  const buyAgain = await serverGet<{ items: BuyAgainItem[] }>("/customer/buy-again");
  const buyAgainItems = buyAgain.ok ? buyAgain.data.items : [];

  return (
    <div className="dash-stack">
      <section aria-labelledby="cust-stats">
        <h2 id="cust-stats">Your shopping so far</h2>
        <div className="stat-grid stat-auto">
          <StatCard label="Total orders" value={s.totalOrders} />
          <StatCard label="Pending" value={s.pendingOrders} tone="warn" />
          <StatCard label="Completed" value={s.completedOrders} tone="good" />
          <StatCard label="Cancelled" value={s.cancelledOrders} tone="bad" />
          <StatCard label="Total spent" value={`৳${s.totalSpent}`} hint="delivered orders" />
        </div>
      </section>

      <StatBars
        title="Your orders by outcome"
        rows={[
          { label: "Pending", value: s.pendingOrders, tone: "warn" },
          { label: "Completed", value: s.completedOrders, tone: "good" },
          { label: "Cancelled", value: s.cancelledOrders, tone: "bad" },
        ]}
      />

      <BuyAgainRail items={buyAgainItems} />

      <section aria-labelledby="cust-recent">
        <div className="section-head">
          <h2 id="cust-recent">Recent orders</h2>
          <Link href="/orders" className="auth-link">All orders →</Link>
        </div>
        {s.recentOrders.length === 0 ? (
          <div className="empty-inline">
            No orders yet. <Link href="/shop">Start shopping</Link>
          </div>
        ) : (
          <ul className="order-list">
            {s.recentOrders.map((order) => (
              <li key={order.id} className="panel order-row">
                <div className="order-row-main">
                  <Link href={`/orders/${order.id}`} className="order-number">{order.orderNumber}</Link>
                  <p className="muted order-meta">
                    {order.storeName ?? "GreenBasket"} · {new Date(order.createdAt).toLocaleDateString("en-GB")}
                  </p>
                  <div className="order-chips">
                    <span className={`chip status-${order.status}`}>{order.status.replaceAll("_", " ")}</span>
                    <span className={`chip pay-${order.paymentStatus}`}>{order.paymentStatus}</span>
                  </div>
                </div>
                <div className="order-row-side">
                  <b>৳{order.total}</b>
                  <Link href={`/orders/${order.id}`} className="auth-link">View →</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

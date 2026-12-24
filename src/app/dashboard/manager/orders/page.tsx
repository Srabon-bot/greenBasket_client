import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { OrderList } from "@/lib/order-types";
import { ApiError } from "@/components/dashboard/DashShell";
import { OrderStatusControl } from "@/components/dashboard/OrderStatusControl";
import { formatSlotShort } from "@/lib/slot-format";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const STATUSES = ["pending", "confirmed", "ready_for_delivery", "out_for_delivery", "delivered", "cancelled"];

export default async function ManagerOrdersPage({ searchParams }: { searchParams: SearchParams }) {
  await requireRole("manager", "/dashboard/manager/orders");
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : undefined);
  const page = Math.max(1, Number(one("page")) || 1);
  const status = one("status");
  const search = one("search");

  const query = new URLSearchParams({ page: String(page) });
  if (status) query.set("status", status);
  if (search) query.set("search", search);
  const result = await serverGet<OrderList & { hasStore: boolean }>(`/manager/orders?${query}`);

  return (
    <div className="dash-stack">
      <h2>Incoming orders</h2>

      <form className="filter-search" method="get" role="search">
        <label className="sr-only" htmlFor="mgr-order-search">Search orders</label>
        <input id="mgr-order-search" name="search" type="search" defaultValue={search ?? ""} placeholder="Order number or customer…" />
        <select name="status" defaultValue={status ?? ""} aria-label="Filter by status">
          <option value="">All statuses</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>{value.replaceAll("_", " ")}</option>
          ))}
        </select>
        <button type="submit" className="btn btn-line">Filter</button>
        {status || search ? <Link href="/dashboard/manager/orders" className="auth-link">Clear</Link> : null}
      </form>

      {!result.ok ? (
        <ApiError message={result.error} retryHref="/dashboard/manager/orders" />
      ) : result.data.items.length === 0 ? (
        <div className="empty-inline">No orders match. New orders from your store appear here.</div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th><th>Move to</th></tr>
              </thead>
              <tbody>
                {result.data.items.map((order) => (
                  <tr key={order.id}>
                    <td data-label="Order"><Link href={`/orders/${order.id}`}>{order.orderNumber}</Link></td>
                    <td data-label="Customer">
                      {order.customerName ?? "Customer"}
                      {order.delivery?.phone ? <span className="muted block small">{order.delivery.phone}</span> : null}
                    </td>
                    <td data-label="Date">
                      {new Date(order.createdAt).toLocaleDateString("en-GB")}
                      {order.deliverySlotStart ? ` · Slot ${formatSlotShort(order.deliverySlotStart)}` : ""}
                    </td>
                    <td data-label="Total">৳{order.total}</td>
                    <td data-label="Payment"><span className={`chip pay-${order.paymentStatus}`}>{order.paymentStatus}</span></td>
                    <td data-label="Status"><span className={`chip status-${order.status}`}>{order.status.replaceAll("_", " ")}</span></td>
                    <td data-label="Move to"><OrderStatusControl orderId={order.id} orderNumber={order.orderNumber} status={order.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {result.data.totalPages > 1 ? (
            <nav className="pagination" aria-label="Order pages">
              {page > 1 ? (
                <Link className="page-btn" rel="prev" href={`/dashboard/manager/orders?${new URLSearchParams({ ...(status ? { status } : {}), ...(search ? { search } : {}), page: String(page - 1) })}`}>← Prev</Link>
              ) : null}
              <span className="page-btn on" aria-current="page">{page} / {result.data.totalPages}</span>
              {page < result.data.totalPages ? (
                <Link className="page-btn" rel="next" href={`/dashboard/manager/orders?${new URLSearchParams({ ...(status ? { status } : {}), ...(search ? { search } : {}), page: String(page + 1) })}`}>Next →</Link>
              ) : null}
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}

import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAuth } from "@/lib/auth";
import { fetchServerOrders } from "@/lib/server-orders";
import { formatSlotShort } from "@/lib/slot-format";

export const metadata: Metadata = { title: "Your orders" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default async function OrdersPage({ searchParams }: { searchParams: SearchParams }) {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect("/login?next=/orders");

  const params = await searchParams;
  const placed = typeof params.placed === "string" ? params.placed : null;
  const page = Math.max(1, Number(params.page) || 1);
  const result = await fetchServerOrders(page);

  return (
    <main className="page wrap orders-page">
      <header className="shop-head">
        <p className="sign-kicker">Your history</p>
        <h1>Your orders</h1>
        <p className="muted">Every order, split by the store that packed it.</p>
      </header>

      {placed ? (
        <div className="notice order-placed" role="status">
          <b>Order placed{placed ? ` · ${placed}` : ""}.</b> Your basket is empty and the
          store has been notified. Keep this order number for reference.
        </div>
      ) : null}

      {!result.ok ? (
        <div className="panel health-bad" role="alert">
          <p style={{ margin: "0 0 6px" }}><b>Your orders could not load.</b> {result.error}</p>
          <p className="muted" style={{ margin: 0 }}>
            <Link href="/orders">Try again</Link> or <Link href="/shop">keep shopping</Link>.
          </p>
        </div>
      ) : result.data.items.length === 0 ? (
        <section className="empty-state">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pattern/medallion-flower.svg" alt="" aria-hidden="true" />
          <h2>No orders yet</h2>
          <p className="muted">Your first basket is one click away.</p>
          <Link href="/shop" className="btn btn-solid">Start shopping</Link>
        </section>
      ) : (
        <>
          <ul className="order-list">
            {result.data.items.map((order) => (
              <li key={order.id} className="panel order-row">
                <div className="order-row-main">
                  <Link href={`/orders/${order.id}`} className="order-number">
                    {order.orderNumber}
                  </Link>
                  <p className="muted order-meta">
                    {order.storeName ?? "GreenBasket"} · {order.lines.length} item
                    {order.lines.length === 1 ? "" : "s"} · {dateFmt.format(new Date(order.createdAt))}
                    {order.deliverySlotStart ? ` · Slot ${formatSlotShort(order.deliverySlotStart)}` : ""}
                  </p>
                  <div className="order-chips">
                    <span className={`chip status-${order.status}`}>{order.status}</span>
                    <span className={`chip pay-${order.paymentStatus}`}>
                      {order.paymentMethod === "cod" ? "Cash on delivery" : "Online"} · {order.paymentStatus}
                    </span>
                  </div>
                </div>
                <div className="order-row-side">
                  <b>৳{order.total}</b>
                  <Link href={`/orders/${order.id}`} className="auth-link">View →</Link>
                </div>
              </li>
            ))}
          </ul>

          {result.data.totalPages > 1 ? (
            <nav className="pagination" aria-label="Order pages">
              {page > 1 ? <Link className="page-btn" href={`/orders?page=${page - 1}`} rel="prev">← Prev</Link> : null}
              <span className="page-btn on" aria-current="page">{page} / {result.data.totalPages}</span>
              {page < result.data.totalPages ? <Link className="page-btn" href={`/orders?page=${page + 1}`} rel="next">Next →</Link> : null}
            </nav>
          ) : null}
        </>
      )}
    </main>
  );
}

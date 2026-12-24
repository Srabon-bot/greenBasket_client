import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAuth } from "@/lib/auth";
import { fetchServerOrder } from "@/lib/server-orders";
import { CancelOrderButton } from "@/components/dashboard/CancelOrderButton";
import { PayNowButton } from "@/components/checkout/PayNowButton";
import { ReorderButton } from "@/components/customer/ReorderButton";
import { formatSlotWindow } from "@/lib/slot-format";

export const metadata: Metadata = { title: "Order" };

type Params = Promise<{ id: string }>;

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default async function OrderPage({ params }: { params: Params }) {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect("/login?next=/orders");

  const { id } = await params;
  const order = await fetchServerOrder(id);
  if (!order) notFound();

  const role = (session.user as { role?: string }).role;
  const canCancel = role === "customer" && ["pending", "confirmed"].includes(order.status);
  const canPay =
    role === "customer" &&
    order.paymentMethod !== "cod" &&
    order.paymentStatus !== "paid" &&
    !["cancelled", "delivered"].includes(order.status);

  return (
    <main className="page wrap order-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/orders">Your orders</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{order.orderNumber}</span>
      </nav>

      <header className="order-head">
        <div>
          <h1>{order.orderNumber}</h1>
          <p className="muted" style={{ margin: 0 }}>
            {order.storeName ?? "GreenBasket"} · placed {dateFmt.format(new Date(order.createdAt))}
          </p>
        </div>
        <div className="order-head-actions">
          <span className={`chip status-${order.status}`}>{order.status}</span>
          {canPay ? <PayNowButton orderId={order.id} /> : null}
          {role === "customer" ? <ReorderButton orderId={order.id} /> : null}
          {canCancel ? <CancelOrderButton order={order} /> : null}
        </div>
      </header>

      <div className="order-layout">
        <section className="panel" aria-labelledby="order-items">
          <h2 id="order-items">Items</h2>
          <ul className="order-lines">
            {order.lines.map((line, index) => (
              <li key={`${line.productId ?? line.name}-${index}`} className="order-line">
                <span className="cart-thumb">
                  {line.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={line.image} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">🥬</span>
                  )}
                </span>
                <div>
                  <b>{line.name}</b>
                  <p className="muted" style={{ margin: 0, fontSize: 14 }}>
                    {line.qty} × ৳{line.finalPrice} · {line.unit}
                  </p>
                </div>
                <b className="order-line-total">৳{line.lineTotal}</b>
              </li>
            ))}
          </ul>
          <dl className="summary-rows" style={{ marginTop: 14 }}>
            <div><dt>Subtotal</dt><dd>৳{order.subtotal}</dd></div>
            {order.discount > 0 ? <div><dt>Discount{order.couponCode ? ` (${order.couponCode})` : ""}</dt><dd className="save">−৳{order.discount}</dd></div> : null}
            <div><dt>Delivery</dt><dd>৳{order.deliveryFee}</dd></div>
            <div className="summary-total"><dt>Total</dt><dd>৳{order.total}</dd></div>
          </dl>
        </section>

        <aside className="order-side">
          <section className="panel" aria-labelledby="order-delivery">
            <h2 id="order-delivery">Delivery</h2>
            {order.delivery ? (
              <p style={{ margin: 0 }}>
                <b>{order.delivery.name}</b>
                <br />
                {order.delivery.phone}
                <br />
                <span className="muted">{order.delivery.address}</span>
                {order.delivery.notes ? (
                  <>
                    <br />
                    <span className="muted">Note: {order.delivery.notes}</span>
                  </>
                ) : null}
              </p>
            ) : (
              <p className="muted" style={{ margin: 0 }}>No delivery details on this order.</p>
            )}
            {order.deliverySlotStart ? (
              <p className="muted" style={{ margin: "6px 0 0", fontSize: 14 }}>
                Delivery window: {formatSlotWindow(order.deliverySlotStart, order.deliverySlotEnd)}
              </p>
            ) : null}
          </section>

          <section className="panel" aria-labelledby="order-payment">
            <h2 id="order-payment">Payment</h2>
            <p style={{ margin: 0 }}>
              {order.paymentMethod === "cod" ? "Cash on delivery" : "Online payment"} ·{" "}
              <span className={`chip pay-${order.paymentStatus}`}>{order.paymentStatus}</span>
            </p>
            {order.tranId ? <p className="muted" style={{ margin: "6px 0 0", fontSize: 13 }}>Transaction {order.tranId}</p> : null}
          </section>

          {order.events.length > 0 ? (
            <section className="panel" aria-labelledby="order-history">
              <h2 id="order-history">History</h2>
              <ol className="order-events">
                {order.events.map((event) => (
                  <li key={event.id}>
                    <b>{event.to}</b>
                    <span className="muted">
                      {event.from ? ` from ${event.from}` : ""} · {event.actorRole} ·{" "}
                      {dateFmt.format(new Date(event.at))}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
        </aside>
      </div>

      <p className="muted" style={{ margin: 0 }}>
        Need a change? Cancelling an order arrives with your account dashboard. Until then,
        contact the store from the order details.
      </p>
    </main>
  );
}

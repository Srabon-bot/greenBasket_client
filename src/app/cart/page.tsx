import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAuth } from "@/lib/auth";
import { fetchServerCart } from "@/lib/server-cart";
import { CartLineControls } from "@/components/cart/CartLineControls";
import { ClearCartButton, CouponForm } from "@/components/cart/CartActions";
import { Collapsible } from "@/components/mobile/Collapsible";

export const metadata: Metadata = { title: "Your cart" };

export default async function CartPage() {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect("/login?next=/cart");

  const result = await fetchServerCart();

  if (!result.ok) {
    return (
      <main className="page wrap cart-page" style={{ paddingTop: 28 }}>
        <h1 style={{ fontSize: 32, marginBottom: 10 }}>Your cart</h1>
        <div className="panel health-bad" role="alert">
          <p style={{ margin: "0 0 6px" }}><b>Your cart could not load.</b> {result.error}</p>
          <p className="muted" style={{ margin: 0 }}>
            <Link href="/cart">Try again</Link> or <Link href="/shop">keep shopping</Link>.
          </p>
        </div>
      </main>
    );
  }

  const cart = result.cart;

  if (cart.items.length === 0) {
    return (
      <main className="page wrap cart-page">
        <h1>Your cart</h1>
        <section className="empty-state">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pattern/medallion-flower.svg" alt="" aria-hidden="true" />
          <h2>Your basket is empty</h2>
          <p className="muted">Fill it with fresh groceries from the bazar board.</p>
          <Link href="/shop" className="btn btn-solid">Start shopping</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page wrap cart-page">
      <div className="cart-head">
        <h1>Your cart</h1>
        <p className="muted" style={{ margin: 0 }}>
          {cart.totalQuantity} item{cart.totalQuantity === 1 ? "" : "s"} from {cart.groups.length} store
          {cart.groups.length === 1 ? "" : "s"}
        </p>
      </div>

      {cart.warnings.length > 0 ? (
        <div className="notice cart-warnings" role="status">
          {cart.warnings.map((warning) => <p key={warning} style={{ margin: 0 }}>{warning}</p>)}
        </div>
      ) : null}

      <div className="cart-layout">
        <section className="cart-groups" aria-label="Cart items">
          {cart.groups.map((group) => (
            <article key={group.storeId} className="panel cart-group">
              <header className="cart-group-head">
                <h2>{group.storeName}</h2>
                <Link href={`/shop?store=${group.storeSlug}`} className="auth-link">Visit store →</Link>
              </header>

              <ul className="cart-lines">
                {group.items.map((line) => (
                  <li key={line.productId} className={line.available ? "cart-line" : "cart-line unavailable"}>
                    <Link href={`/shop/${line.productId}`} className="cart-thumb" aria-label={line.name}>
                      {line.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={line.image} alt="" loading="lazy" />
                      ) : (
                        <span aria-hidden="true">🥬</span>
                      )}
                    </Link>
                    <div className="cart-line-info">
                      <Link href={`/shop/${line.productId}`} className="cart-line-name">{line.name}</Link>
                      <span className="muted">{line.unit} · ৳{line.price} each</span>
                      {line.priceChanged ? <span className="line-note">Price updated since you added it.</span> : null}
                      {!line.available ? (
                        <span className="line-note danger">
                          {line.unavailableReason ?? "Not available right now"}
                        </span>
                      ) : line.stock <= 5 ? (
                        <span className="line-note">Only {line.stock} left in stock</span>
                      ) : null}
                      <CartLineControls productId={line.productId} qty={line.qty} stock={line.stock} name={line.name} />
                    </div>
                    <div className="cart-line-total">
                      <b>৳{line.lineTotal}</b>
                    </div>
                  </li>
                ))}
              </ul>

              <footer className="cart-group-foot">
                <span>Subtotal ৳{group.subtotal}</span>
                {group.discount > 0 ? <span className="save">−৳{group.discount}</span> : null}
                <span>Delivery ৳{group.deliveryFee}</span>
                <b>৳{group.total}</b>
              </footer>
            </article>
          ))}
        </section>

        <aside className="panel cart-summary" aria-label="Order summary">
          <h2>Summary</h2>
          <Collapsible label={<>Summary · <b>৳{cart.total}</b></>}>
            <dl className="summary-rows">
              <div><dt>Total quantity</dt><dd>{cart.totalQuantity}</dd></div>
              <div><dt>Subtotal</dt><dd>৳{cart.subtotal}</dd></div>
              {cart.discount > 0 ? <div><dt>Discount</dt><dd className="save">−৳{cart.discount}</dd></div> : null}
              <div><dt>Delivery</dt><dd>৳{cart.deliveryFee}</dd></div>
              <div className="summary-total"><dt>Total</dt><dd>৳{cart.total}</dd></div>
            </dl>

            <CouponForm appliedCode={cart.couponCode} />

            <div className="summary-actions">
              <Link href="/shop" className="btn btn-line">Add more items</Link>
              <ClearCartButton />
            </div>
          </Collapsible>

          <Link href="/checkout" className="btn btn-solid summary-primary">Proceed to checkout · ৳{cart.total}</Link>
          <p className="muted" style={{ margin: "10px 0 0", fontSize: 13 }}>
            Cash on delivery today; card, bKash and Nagad arrive with the payment slice.
          </p>
        </aside>
      </div>
    </main>
  );
}

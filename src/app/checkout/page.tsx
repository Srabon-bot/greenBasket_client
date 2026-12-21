import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAuth } from "@/lib/auth";
import { fetchServerCart } from "@/lib/server-cart";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect("/login?next=/checkout");

  const result = await fetchServerCart();

  if (!result.ok) {
    return (
      <main className="page wrap checkout-page" style={{ paddingTop: 28 }}>
        <h1 style={{ fontSize: 32, marginBottom: 10 }}>Checkout</h1>
        <div className="panel health-bad" role="alert">
          <p style={{ margin: "0 0 6px" }}><b>Checkout could not load.</b> {result.error}</p>
          <p className="muted" style={{ margin: 0 }}>
            <Link href="/checkout">Try again</Link> or <Link href="/cart">back to your cart</Link>.
          </p>
        </div>
      </main>
    );
  }

  if (result.cart.items.length === 0) redirect("/cart");

  return (
    <main className="page wrap checkout-page">
      <header className="shop-head">
        <p className="sign-kicker">Almost at your door</p>
        <h1>Checkout</h1>
        <p className="muted">Where should we deliver? You pay the rider when it arrives.</p>
      </header>
      <CheckoutForm cart={result.cart} />
    </main>
  );
}

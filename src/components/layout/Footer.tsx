import Link from "next/link";
import { ShoppingBasket } from "lucide-react";

/** Footer top edge carries the stitch-only quiet binding (Purpose Map v2):
 *  edge binding only — no motifs, no medallions. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="bind-band" aria-hidden="true" />
        <div className="foot-grid">
          <div>
            <Link className="brand" href="/" aria-label="GreenBasket home" style={{ marginBottom: 10 }}>
              <span className="brand-mark" aria-hidden="true">
                <ShoppingBasket size={21} aria-hidden />
              </span>
              <span className="brand-word">GreenBasket</span>
            </Link>
            <p className="muted" style={{ maxWidth: "34ch", margin: 0 }}>
              A smart grocery marketplace for Dhaka — three neighbourhood stores, one basket.
            </p>
          </div>
          <nav aria-label="Shop">
            <h3>Shop</h3>
            <Link href="/shop">All products</Link>
            <Link href="/#offers">Special offers</Link>
            <Link href="/stores">Store directory</Link>
            <Link href="/cart">My cart</Link>
            <Link href="/wishlist">My wishlist</Link>
            <Link href="/dashboard">Track order</Link>
          </nav>
          <nav aria-label="Dashboard">
            <h3>Dashboard</h3>
            <Link href="/dashboard">Customer account</Link>
            <Link href="/dashboard">Store manager</Link>
            <Link href="/dashboard">Admin overview</Link>
          </nav>
          <nav aria-label="Help">
            <h3>Help</h3>
            <Link href="/assistant">AI assistant</Link>
            <Link href="/#why">Why GreenBasket</Link>
            <Link href="/#areas">Delivery areas</Link>
          </nav>
        </div>
        <p className="muted" style={{ marginTop: 26, fontSize: "13.5px" }}>
          © 2026 GreenBasket · Night market prices, morning delivery
        </p>
      </div>
    </footer>
  );
}

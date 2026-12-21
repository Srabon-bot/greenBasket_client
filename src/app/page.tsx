import Link from "next/link";
import { fetchFeatured } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

export const dynamic = "force-dynamic";

/**
 * Home: the bazar signboard plus live featured groceries from the API.
 * If the API is unreachable the sections degrade to a readable notice,
 * never a blank page.
 */
export default async function HomePage() {
  const featured = await fetchFeatured(8);

  return (
    <main className="page wrap">
      <section className="hero">
        <div className="signboard">
          <p className="sign-kicker">From Dhaka neighbourhood stores, delivered today</p>
          <h1>
            Fresh groceries, <span className="hl">straight from the bazar.</span>
          </h1>
          <p className="lead">
            Rice, fish, mangoes and daily needs from three neighbourhood stores in
            Dhanmondi, Uttara and Mirpur. Pay cash on delivery or online.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn btn-solid" href="/shop">
              Shop now
            </Link>
            <Link className="btn btn-line" href="/dashboard">
              Your dashboard
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <b>3 stores</b>
              <span>Dhanmondi · Uttara · Mirpur</span>
            </div>
            <div>
              <b>Fresh daily</b>
              <span>stock shown live</span>
            </div>
            <div>
              <b>Cash on delivery</b>
              <span>or pay online</span>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="corner-motif cl" src="/pattern/kalka-corner.svg" alt="" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="corner-motif cr" src="/pattern/kalka-corner.svg" alt="" aria-hidden />
        </div>
      </section>

      <section className="home-section" aria-labelledby="featured-title">
        <div className="section-head">
          <h2 id="featured-title">Fresh on the board</h2>
          <Link href="/shop" className="auth-link">See all in the shop →</Link>
        </div>
        {featured.length > 0 ? (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="panel health-bad" role="status">
            <p style={{ margin: "0 0 6px" }}><b>The catalogue is not loading right now.</b></p>
            <p className="muted" style={{ margin: 0 }}>
              You can still <Link href="/shop">open the shop</Link> and try again.
            </p>
          </div>
        )}
      </section>

      <section className="home-section" aria-label="How GreenBasket works">
        <div className="grid-3">
          <div className="panel">
            <h3>1 · Pick from the board</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Search, filter by store or price, and compare fresh stock across the bazar.
            </p>
          </div>
          <div className="panel">
            <h3>2 · Fill your basket</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              One basket can mix stores; delivery and totals are shown before you pay.
            </p>
          </div>
          <div className="panel">
            <h3>3 · Delivered today</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Cash on delivery or online payment, with order tracking until it reaches you.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

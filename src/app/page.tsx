import Link from "next/link";
import { fetchFeatured, fetchOffers } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";
import { HeroSlider } from "@/components/home/HeroSlider";
import { Reveal } from "@/components/home/Reveal";

export const dynamic = "force-dynamic";

/**
 * Home: the bazar signboard plus live featured groceries from the API.
 * If the API is unreachable the sections degrade to a readable notice,
 * never a blank page.
 */
export default async function HomePage() {
  const [featuredRaw, offers] = await Promise.all([fetchFeatured(16), fetchOffers(4)]);
  const offerIds = new Set(offers.map((product) => product.id));
  const featured = featuredRaw.filter((product) => !offerIds.has(product.id)).slice(0, 12);
  const board = (offers.length > 0 ? offers : featured).slice(0, 3);

  return (
    <main className="page wrap">
      <section className="hero">
        <div className="signboard">
          <div className="signboard-main">
            <HeroSlider />
            {board.length > 0 ? (
              <aside className="hero-board" aria-label="Today's board">
                <div className="hero-board-head">
                  <span>Today's board</span>
                  <Link href="/shop">See all →</Link>
                </div>
                <ul className="hero-board-list">
                  {board.map((product) => (
                    <li key={product.id}>
                      <Link href={`/shop/${product.slug || product.id}`} className="hero-board-item">
                        {product.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={product.image} alt="" loading="lazy" />
                        ) : (
                          <span className="hero-board-thumb" aria-hidden="true">🥬</span>
                        )}
                        <span className="hero-board-name">{product.name}</span>
                        <b>৳{product.finalPrice}</b>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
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

      {offers.length > 0 ? (
        <section className="home-section" id="offers" aria-labelledby="offers-title">
          <div className="section-head">
            <h2 id="offers-title">Today's special offers</h2>
            <Link href="/shop" className="auth-link">All bargains →</Link>
          </div>
          <Reveal>
          <div className="product-grid offers-rail cols-4">
            {offers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          </Reveal>
        </section>
      ) : null}

      <section className="home-section" aria-labelledby="featured-title">
        <div className="section-head">
          <h2 id="featured-title">Fresh on the board</h2>
          <Link href="/shop" className="auth-link">See all in the shop →</Link>
        </div>
        {featured.length > 0 ? (
          <Reveal>
          <div className="product-grid cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          </Reveal>
        ) : (
          <div className="panel health-bad" role="status">
            <p style={{ margin: "0 0 6px" }}><b>The catalogue is not loading right now.</b></p>
            <p className="muted" style={{ margin: 0 }}>
              You can still <Link href="/shop">open the shop</Link> and try again.
            </p>
          </div>
        )}
      </section>

      <section className="home-section" id="why" aria-labelledby="why-title">
        <div className="section-head">
          <h2 id="why-title">Why GreenBasket</h2>
        </div>
        <Reveal>
        <div className="grid-3">
          <div className="panel">
            <h3>Live shelf counts</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Stock on every card is the store's real count — if it says 5 left, there are 5 left.
            </p>
          </div>
          <div className="panel">
            <h3>Honest bazar prices</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Discounts struck through, delivery fees shown before you pay, totals frozen at order.
            </p>
          </div>
          <div className="panel">
            <h3>Same-day, your area</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Neighbourhood stores deliver to Dhanmondi, Uttara and Mirpur the same day you order.
            </p>
          </div>
          <div className="panel">
            <h3>Secure payment</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Pay by card through secure checkout or cash at your door — cancel free before dispatch.
            </p>
          </div>
        </div>
        </Reveal>
      </section>

      <section className="home-section" id="areas" aria-labelledby="areas-title">
        <div className="section-head">
          <h2 id="areas-title">Delivery areas</h2>
          <Link href="/shop" className="auth-link">Shop your store →</Link>
        </div>
        <Reveal>
        <div className="grid-3">
          <div className="panel">
            <h3>Dhanmondi</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              GreenBasket Fresh Point — morning fish, rooftop herbs and daily needs.
            </p>
          </div>
          <div className="panel">
            <h3>Uttara</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              North-end staples: rice, lentils, oil and family packs at bazar rates.
            </p>
          </div>
          <div className="panel">
            <h3>Mirpur</h3>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              West-side fresh greens, fruit and evening tiffin essentials.
            </p>
          </div>
        </div>
        </Reveal>
      </section>

      <section className="home-section" id="how" aria-label="How GreenBasket works">
        <Reveal>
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
        </Reveal>
      </section>
    </main>
  );
}

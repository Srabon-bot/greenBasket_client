import type { Metadata } from "next";
import Link from "next/link";
import { fetchStores } from "@/lib/catalog";

export const metadata: Metadata = { title: "Stores" };
export const dynamic = "force-dynamic";

export default async function StoresPage() {
  const stores = await fetchStores();

  return (
    <main className="page wrap">
      <p className="sign-kicker">Three neighbourhood stores, one basket</p>
      <h1 style={{ marginTop: 0 }}>Our stores</h1>
      {stores.length === 0 ? (
        <div className="panel" role="status">
          <p style={{ margin: "0 0 6px" }}><b>The store directory is not loading right now.</b></p>
          <p className="muted" style={{ margin: 0 }}>
            You can still <Link href="/shop">browse every product</Link> in the shop.
          </p>
        </div>
      ) : (
        <div className="grid-3">
          {stores.map((store) => (
            <article key={store.id} className="panel store-card">
              <h2 style={{ marginTop: 0 }}>
                <Link href={`/stores/${store.slug}`}>{store.name}</Link>
              </h2>
              <p className="muted" style={{ margin: "0 0 8px" }}>
                {[store.area, store.address].filter(Boolean).join(" · ") || "Dhaka"}
              </p>
              {store.description ? <p style={{ margin: "0 0 8px" }}>{store.description}</p> : null}
              <p className="muted small" style={{ margin: "0 0 12px" }}>
                Delivery ৳{store.deliveryFee ?? 0}
                {store.freeDeliveryOver != null ? ` · free over ৳${store.freeDeliveryOver}` : ""}
                {store.productCount != null ? ` · ${store.productCount} products` : ""}
              </p>
              <Link href={`/stores/${store.slug}`} className="btn btn-line">Visit storefront →</Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

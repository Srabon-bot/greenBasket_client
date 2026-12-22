import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchProducts, fetchStore } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

type Params = Promise<{ slugOrId: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slugOrId } = await params;
  const store = await fetchStore(slugOrId);
  if (!store) notFound();
  return {
    title: store.name,
    description: store.description?.slice(0, 160) || `${store.name} at GreenBasket.`,
  };
}

export default async function StorefrontPage({ params }: { params: Params }) {
  const { slugOrId } = await params;
  const store = await fetchStore(slugOrId);
  if (!store) notFound();

  const page = await fetchProducts({ store: store.slug, page: "1" });
  const products = page.ok ? page.data.items : [];

  return (
    <main className="page wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/stores">Stores</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{store.name}</span>
      </nav>

      <section className="panel" style={{ marginBottom: 22 }}>
        <p className="sign-kicker">{store.area || "Dhaka"}</p>
        <h1 style={{ margin: "4px 0 8px" }}>{store.name}</h1>
        {store.description ? <p style={{ margin: "0 0 8px", maxWidth: "62ch" }}>{store.description}</p> : null}
        <p className="muted" style={{ margin: 0, fontSize: 14 }}>
          {[store.address ? store.address : null, store.phone ? store.phone : null].filter(Boolean).join(" · ")}
          {` · Delivery ৳${store.deliveryFee ?? 0}`}
          {store.freeDeliveryOver != null ? ` (free over ৳${store.freeDeliveryOver})` : ""}
        </p>
      </section>

      <section aria-labelledby="store-products">
        <div className="section-head">
          <h2 id="store-products">Selling now</h2>
          <Link href={`/shop?store=${store.slug}`} className="auth-link">Filter in shop →</Link>
        </div>
        {products.length === 0 ? (
          <div className="panel" role="status">
            <p style={{ margin: 0 }}>No products are listed from this store right now — check back after the morning delivery.</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

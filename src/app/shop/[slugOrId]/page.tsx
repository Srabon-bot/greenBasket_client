import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchProduct, fetchStore } from "@/lib/catalog";

type Params = Promise<{ slugOrId: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slugOrId } = await params;
  const product = await fetchProduct(slugOrId);
  if (!product) notFound();
  return {
    title: product.name,
    description: product.description.slice(0, 160) || `${product.name} at GreenBasket.`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slugOrId } = await params;
  const product = await fetchProduct(slugOrId);
  if (!product) notFound();

  const store = product.storeSlug ? await fetchStore(product.storeSlug) : null;
  const outOfStock = product.stock <= 0;

  return (
    <main className="page wrap product-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        <span aria-hidden="true">/</span>
        {product.category ? <Link href={`/shop?category=${product.category}`}>{product.categoryName}</Link> : null}
        {product.category ? <span aria-hidden="true">/</span> : null}
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail">
        <div className="detail-media">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} />
          ) : (
            <span className="thumb-fallback big" aria-hidden="true">🥬</span>
          )}
          {product.discountPercent > 0 ? (
            <span className="discount-badge">-{product.discountPercent}%</span>
          ) : null}
        </div>

        <div className="detail-body">
          <p className="sign-kicker">{product.storeName ?? "GreenBasket"}</p>
          <h1>{product.name}</h1>
          <p className="product-meta">
            {product.categoryName} · sold by {product.unit}
            {product.ratingCount > 0 ? ` · ★ ${product.ratingAvg} (${product.ratingCount} reviews)` : ""}
          </p>

          <div className="detail-price">
            <b>৳{product.finalPrice}</b>
            {product.discountPrice != null ? (
              <>
                <s>৳{product.price}</s>
                <span className="save">Save ৳{(product.price - product.finalPrice).toFixed(0)}</span>
              </>
            ) : null}
            <span className={outOfStock ? "stock out" : product.stock <= product.lowStockAt ? "stock low" : "stock ok"}>
              {outOfStock ? "Out of stock" : product.stock <= product.lowStockAt ? `Only ${product.stock} left` : `${product.stock} in stock`}
            </span>
          </div>

          {product.description ? <p className="detail-desc">{product.description}</p> : null}

          {product.tags.length > 0 ? (
            <ul className="tag-list" aria-label="Tags">
              {product.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          ) : null}

          <div className="detail-actions">
            <button type="button" className="btn btn-solid" disabled title="Adding to cart arrives with the cart slice">
              Add to cart
            </button>
            <Link href="/shop" className="btn btn-line">Keep shopping</Link>
          </div>
          <p className="muted" style={{ fontSize: 13, margin: "8px 0 0" }}>
            Cart and checkout arrive in the next slices.
          </p>
        </div>
      </div>

      {store ? (
        <section className="panel store-panel">
          <h2>{store.name}</h2>
          <p className="muted" style={{ margin: "4px 0 8px" }}>
            {[store.area, store.address].filter(Boolean).join(" · ") || "Dhaka"}
            {store.phone ? ` · ${store.phone}` : ""}
          </p>
          {store.description ? <p style={{ margin: "0 0 8px" }}>{store.description}</p> : null}
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>
            Delivery ৳{store.deliveryFee ?? 0}
            {store.freeDeliveryOver != null ? ` (free over ৳${store.freeDeliveryOver})` : ""}
            {store.productCount != null ? ` · ${store.productCount} products` : ""}
          </p>
          <Link href={`/shop?store=${store.slug}`} className="auth-link" style={{ display: "inline-block", marginTop: 8 }}>
            See everything from this store →
          </Link>
        </section>
      ) : null}
    </main>
  );
}

import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { fetchProduct, fetchReviews, fetchStore } from "@/lib/catalog";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { getAuth } from "@/lib/auth";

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
  // Brief: signed-out visitors go to login first; after login they land
  // back on this exact product (login honours ?next=).
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect(`/login?next=/shop/${slugOrId}`);

  const product = await fetchProduct(slugOrId);
  if (!product) notFound();

  const store = product.storeSlug ? await fetchStore(product.storeSlug) : null;
  const reviews = await fetchReviews(product.id);
  const role = (session?.user as { role?: string } | undefined)?.role;
  const canReview = Boolean(session) && role === "customer";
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
            <AddToCartButton productId={product.id} stock={product.stock} />
            <WishlistButton productId={product.id} productName={product.name} />
            <Link href="/shop" className="btn btn-line">Keep shopping</Link>
          </div>
          <p className="muted" style={{ fontSize: 13, margin: "8px 0 0" }}>
            Cash on delivery at your door — tracking link after you order.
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
          <span style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 8 }}>
            <Link href={`/stores/${store.slug}`} className="auth-link">Visit storefront →</Link>
            <Link href={`/shop?store=${store.slug}`} className="auth-link">See everything from this store →</Link>
          </span>
        </section>
      ) : null}

      <section className="panel reviews-panel" aria-labelledby="reviews-title">
        <h2 id="reviews-title">Reviews{product.ratingCount > 0 ? ` · ★ ${product.ratingAvg} (${product.ratingCount})` : ""}</h2>
        {reviews.length === 0 ? (
          <p className="muted">No reviews yet — buyers who order this product can be the first to rate it.</p>
        ) : (
          <ul className="review-list">
            {reviews.map((review) => (
              <li key={review.id} className="review-row">
                <p style={{ margin: "0 0 4px" }}>
                  <b>{review.reviewer.name}</b>{" "}
                  <span aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>{" "}
                  <span className="muted small">{new Date(review.createdAt).toLocaleDateString("en-GB")}</span>
                </p>
                {review.comment ? <p style={{ margin: 0 }}>{review.comment}</p> : null}
              </li>
            ))}
          </ul>
        )}
        {canReview ? (
          <ReviewForm productId={product.id} />
        ) : (
          <p className="muted" style={{ marginBottom: 0 }}>
            <Link href={`/login?next=/shop/${product.slug || product.id}`}>Sign in as a customer</Link> who bought this to leave a review.
          </p>
        )}
      </section>
    </main>
  );
}

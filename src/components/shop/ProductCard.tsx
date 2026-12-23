import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { WishlistButton } from "@/components/wishlist/WishlistButton";

function stockLabel(product: Product) {
  if (product.stock <= 0) return { text: "Out of stock", className: "stock out" };
  if (product.stock <= product.lowStockAt) return { text: `Only ${product.stock} left`, className: "stock low" };
  return { text: "In stock", className: "stock ok" };
}

export function ProductCard({ product }: { product: Product }) {
  const href = `/shop/${product.slug || product.id}`;
  const stock = stockLabel(product);

  return (
    <article className="product-card">
      <Link href={href} className="product-thumb" aria-label={product.name}>
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt="" loading="lazy" />
        ) : (
          <span className="thumb-fallback" aria-hidden="true">🥬</span>
        )}
        {product.discountPercent > 0 ? (
          <span className="discount-badge">-{product.discountPercent}%</span>
        ) : null}
      </Link>
      <div className="product-body">
        <p className="product-store">{product.storeName ?? "GreenBasket"}</p>
        <h3 className="product-name">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="product-meta">
          {product.categoryName} · {product.unit}
        </p>
        <div className="product-price">
          <b>৳{product.finalPrice}</b>
          {product.discountPrice != null ? <s>৳{product.price}</s> : null}
        </div>
        <div className="product-foot">
          <span className={stock.className}>{stock.text}</span>
          {product.ratingCount > 0 ? (
            <span className="product-rating" aria-label={`Rated ${product.ratingAvg} out of 5`}>
              ★ {product.ratingAvg} ({product.ratingCount})
            </span>
          ) : null}
        </div>
        <div className="card-actions">
          <AddToCartButton productId={product.id} stock={product.stock} label="Add" />
          <Link href={href} className="btn btn-line card-details">Details</Link>
          <WishlistButton productId={product.id} productName={product.name} />
        </div>
      </div>
    </article>
  );
}

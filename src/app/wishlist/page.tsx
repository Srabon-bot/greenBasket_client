import type { Metadata } from "next";
import Link from "next/link";
import { serverGet } from "@/lib/server-request";
import { requireRole } from "@/lib/roles";
import type { Product } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";
import { ApiError } from "@/components/dashboard/DashShell";

export const metadata: Metadata = { title: "Wishlist" };
export const dynamic = "force-dynamic";

export default async function WishlistPage() {
  await requireRole("customer", "/wishlist");
  const result = await serverGet<{ items: Product[] }>("/wishlist");

  return (
    <main className="page wrap">
      <h1 style={{ marginTop: 0 }}>Your wishlist</h1>
      {!result.ok ? (
        <ApiError message={result.error} retryHref="/wishlist" />
      ) : result.data.items.length === 0 ? (
        <section className="empty-state">
          <p className="sign-kicker">Nothing saved yet</p>
          <h2>Your wishlist is empty</h2>
          <p className="muted">Tap the heart on any product and it will wait for you here.</p>
          <Link href="/shop" className="btn btn-solid">Start shopping</Link>
        </section>
      ) : (
        <div className="product-grid">
          {result.data.items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

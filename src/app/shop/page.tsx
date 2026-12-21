import Link from "next/link";
import type { Metadata } from "next";
import { FilterBar } from "@/components/shop/FilterBar";
import { Pagination } from "@/components/shop/Pagination";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  fetchProducts,
  hasActiveFilters,
  type ShopFilters,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse fresh groceries from Dhaka neighbourhood stores.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function readFilters(params: Record<string, string | string[] | undefined>): ShopFilters {
  const one = (key: string) => {
    const value = params[key];
    return typeof value === "string" ? value : Array.isArray(value) ? value[0] : undefined;
  };
  return {
    search: one("search")?.trim() || undefined,
    category: one("category") || undefined,
    store: one("store") || undefined,
    minPrice: one("minPrice") || undefined,
    maxPrice: one("maxPrice") || undefined,
    inStock: one("inStock") || undefined,
    minRating: one("minRating") || undefined,
    sort: one("sort") || undefined,
    page: one("page") || undefined,
  };
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const filters = readFilters(await searchParams);
  const requestedPage = Math.max(1, Number(filters.page) || 1);
  const result = await fetchProducts({ ...filters, page: String(requestedPage) });

  if (!result.ok) {
    return (
      <main className="page wrap" style={{ paddingTop: 28 }}>
        <h1 style={{ fontSize: 32, marginBottom: 10 }}>Shop</h1>
        <div className="panel health-bad" role="alert">
          <p style={{ margin: "0 0 6px" }}><b>The shop could not load.</b> {result.error}</p>
          <p className="muted" style={{ margin: 0 }}>
            The catalogue API may be waking up. <Link href="/shop">Try again</Link>.
          </p>
        </div>
      </main>
    );
  }

  const { items, total, page, totalPages, facets } = result.data;
  const active = hasActiveFilters(filters);

  return (
    <main className="page wrap shop-page">
      <header className="shop-head">
        <p className="sign-kicker">Fresh from the bazar board</p>
        <h1>Shop groceries</h1>
        <p className="muted">
          {total === 0
            ? "No products match right now."
            : `${total} product${total === 1 ? "" : "s"} across ${facets.stores.length || "our"} store${facets.stores.length === 1 ? "" : "s"}`}
          {page > 1 ? ` · page ${page} of ${totalPages}` : ""}
        </p>
      </header>

      <FilterBar filters={filters} facets={facets} />

      {items.length === 0 ? (
        <section className="empty-state" aria-live="polite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pattern/medallion-flower.svg" alt="" aria-hidden="true" />
          <h2>No groceries match</h2>
          <p className="muted">
            Nothing on the board for that combination. Try a wider price range or another store.
          </p>
          <Link href="/shop" className="btn btn-solid">Clear filters</Link>
        </section>
      ) : (
        <>
          <div className="product-grid">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination filters={filters} page={page} totalPages={totalPages} />
        </>
      )}

      {active && items.length > 0 ? (
        <p className="muted shop-clear">
          <Link href="/shop" className="auth-link">Clear all filters</Link>
        </p>
      ) : null}
    </main>
  );
}

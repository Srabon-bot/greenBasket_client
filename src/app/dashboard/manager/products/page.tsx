import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { ProductPage } from "@/lib/catalog";
import { ApiError } from "@/components/dashboard/DashShell";
import { DeleteProductButton } from "@/components/dashboard/DeleteProductButton";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ManagerProductsPage({ searchParams }: { searchParams: SearchParams }) {
  await requireRole("manager", "/dashboard/manager/products");
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : undefined);
  const page = Math.max(1, Number(one("page")) || 1);
  const search = one("search");
  const status = one("status") ?? "active";

  const query = new URLSearchParams({ page: String(page) });
  if (search) query.set("search", search);
  if (status && status !== "all") query.set("status", status);
  const result = await serverGet<ProductPage>(`/manager/products?${query}`);

  return (
    <div className="dash-stack">
      <div className="section-head">
        <h2>My products</h2>
        <Link href="/dashboard/manager/products/new" className="btn btn-solid">+ Add product</Link>
      </div>

      <form className="filter-search" method="get" role="search">
        <label className="sr-only" htmlFor="mgr-product-search">Search my products</label>
        <input id="mgr-product-search" name="search" type="search" defaultValue={search ?? ""} placeholder="Search your products…" />
        <select name="status" defaultValue={status} aria-label="Filter by status">
          <option value="active">Active</option>
          <option value="archived">Archived</option>
          <option value="all">All</option>
        </select>
        <button type="submit" className="btn btn-line">Search</button>
        {search || status !== "active" ? <Link href="/dashboard/manager/products" className="auth-link">Clear</Link> : null}
      </form>

      {!result.ok ? (
        <ApiError message={result.error} retryHref="/dashboard/manager/products" />
      ) : result.data.items.length === 0 ? (
        <div className="empty-inline">
          {search ? `No products match "${search}".` : "No products yet. Add your first product."}{" "}
          {search ? <Link href="/dashboard/manager/products">Clear search</Link> : null}
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {result.data.items.map((product) => (
                  <tr key={product.id}>
                    <td data-label="Product">
                      <b>{product.name}</b>
                      <span className="muted block small">{product.unit}</span>
                    </td>
                    <td data-label="Category">{product.categoryName}</td>
                    <td data-label="Price">
                      ৳{product.finalPrice}
                      {product.discountPrice != null ? <s className="muted block small">৳{product.price}</s> : null}
                    </td>
                    <td data-label="Stock">
                      {product.stock}
                      {product.stock <= 0 ? <span className="chip status-cancelled block">out</span> : product.stock <= product.lowStockAt ? <span className="chip status-pending block">low</span> : null}
                    </td>
                    <td data-label="Status"><span className="chip">{product.status}</span></td>
                    <td data-label="Actions">
                      <div className="row-actions">
                        <Link href={`/dashboard/manager/products/${product.id}`} className="auth-link">Edit</Link>
                        <DeleteProductButton productId={product.id} name={product.name} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {result.data.totalPages > 1 ? (
            <nav className="pagination" aria-label="Product pages">
              {page > 1 ? (
                <Link className="page-btn" rel="prev" href={`/dashboard/manager/products?${new URLSearchParams({ ...(search ? { search } : {}), ...(status !== "active" ? { status } : {}), page: String(page - 1) })}`}>← Prev</Link>
              ) : null}
              <span className="page-btn on" aria-current="page">{page} / {result.data.totalPages}</span>
              {page < result.data.totalPages ? (
                <Link className="page-btn" rel="next" href={`/dashboard/manager/products?${new URLSearchParams({ ...(search ? { search } : {}), ...(status !== "active" ? { status } : {}), page: String(page + 1) })}`}>Next →</Link>
              ) : null}
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}

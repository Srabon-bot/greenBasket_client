import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Paged, Profile } from "@/lib/dashboard-types";
import { ApiError } from "@/components/dashboard/DashShell";
import { ManagerStatusButton } from "@/components/dashboard/ManagerStatusButton";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminManagersPage({ searchParams }: { searchParams: SearchParams }) {
  await requireRole("admin", "/dashboard/admin/managers");
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : undefined);
  const page = Math.max(1, Number(one("page")) || 1);
  const search = one("search");

  const query = new URLSearchParams({ page: String(page) });
  if (search) query.set("search", search);
  const result = await serverGet<Paged<Profile>>(`/admin/managers?${query}`);

  return (
    <div className="dash-stack">
      <h2>Store managers</h2>
      <form className="filter-search" method="get" role="search">
        <label className="sr-only" htmlFor="manager-search">Search managers</label>
        <input id="manager-search" name="search" type="search" defaultValue={search ?? ""} placeholder="Name or email…" />
        <button type="submit" className="btn btn-line">Search</button>
        {search ? <Link href="/dashboard/admin/managers" className="auth-link">Clear</Link> : null}
      </form>

      {!result.ok ? (
        <ApiError message={result.error} retryHref="/dashboard/admin/managers" />
      ) : result.data.items.length === 0 ? (
        <div className="empty-inline">No store managers found.</div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Manager</th><th>Email</th><th>Store</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {result.data.items.map((manager) => (
                  <tr key={manager.id}>
                    <td data-label="Manager"><b>{manager.name || "—"}</b><span className="muted block small">joined {new Date(manager.createdAt).toLocaleDateString("en-GB")}</span></td>
                    <td data-label="Email">{manager.email}</td>
                    <td data-label="Store">{manager.storeName ?? <span className="muted">Unassigned</span>}</td>
                    <td data-label="Status"><span className={`chip ${manager.status === "active" ? "pay-paid" : "pay-failed"}`}>{manager.status}</span></td>
                    <td data-label="Action"><ManagerStatusButton managerId={manager.id} name={manager.name || manager.email} status={manager.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {result.data.totalPages > 1 ? (
            <nav className="pagination" aria-label="Manager pages">
              {page > 1 ? <Link className="page-btn" rel="prev" href={`/dashboard/admin/managers?${new URLSearchParams({ ...(search ? { search } : {}), page: String(page - 1) })}`}>← Prev</Link> : null}
              <span className="page-btn on" aria-current="page">{page} / {result.data.totalPages}</span>
              {page < result.data.totalPages ? <Link className="page-btn" rel="next" href={`/dashboard/admin/managers?${new URLSearchParams({ ...(search ? { search } : {}), page: String(page + 1) })}`}>Next →</Link> : null}
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}

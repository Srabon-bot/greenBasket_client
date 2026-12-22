import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Paged, Transaction } from "@/lib/dashboard-types";
import { ApiError } from "@/components/dashboard/DashShell";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const STATUSES = ["pending", "paid", "failed", "refunded", "unpaid"];

export default async function AdminTransactionsPage({ searchParams }: { searchParams: SearchParams }) {
  await requireRole("admin", "/dashboard/admin/transactions");
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : undefined);
  const page = Math.max(1, Number(one("page")) || 1);
  const status = one("status");

  const query = new URLSearchParams({ page: String(page) });
  if (status) query.set("status", status);
  const result = await serverGet<Paged<Transaction>>(`/admin/transactions?${query}`);

  return (
    <div className="dash-stack">
      <h2>Payment transactions</h2>
      <form className="filter-search" method="get" role="search">
        <select name="status" defaultValue={status ?? ""} aria-label="Filter by payment status">
          <option value="">All payment statuses</option>
          {STATUSES.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <button type="submit" className="btn btn-line">Filter</button>
        {status ? <Link href="/dashboard/admin/transactions" className="auth-link">Clear</Link> : null}
      </form>

      {!result.ok ? (
        <ApiError message={result.error} retryHref="/dashboard/admin/transactions" />
      ) : result.data.items.length === 0 ? (
        <div className="empty-inline">
          {status ? `No ${status} transactions.` : "No payment transactions yet."}
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Transaction</th><th>Order</th><th>Customer</th><th>Amount</th><th>Gateway</th><th>Status</th><th>Paid at</th></tr>
              </thead>
              <tbody>
                {result.data.items.map((tx) => (
                  <tr key={tx.id}>
                    <td data-label="Transaction"><code>{tx.tranId || tx.id.slice(-8)}</code></td>
                    <td data-label="Order">{tx.orderNumber ?? "—"}</td>
                    <td data-label="Customer">{tx.customerName ?? tx.customerEmail ?? "—"}</td>
                    <td data-label="Amount">৳{tx.amount}</td>
                    <td data-label="Gateway">{tx.gateway}{tx.method ? ` · ${tx.method}` : ""}</td>
                    <td data-label="Status"><span className={`chip pay-${tx.status}`}>{tx.status}</span></td>
                    <td data-label="Paid at">{tx.paidAt ? new Date(tx.paidAt).toLocaleString("en-GB") : <span className="muted">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {result.data.totalPages > 1 ? (
            <nav className="pagination" aria-label="Transaction pages">
              {page > 1 ? <Link className="page-btn" rel="prev" href={`/dashboard/admin/transactions?${new URLSearchParams({ ...(status ? { status } : {}), page: String(page - 1) })}`}>← Prev</Link> : null}
              <span className="page-btn on" aria-current="page">{page} / {result.data.totalPages}</span>
              {page < result.data.totalPages ? <Link className="page-btn" rel="next" href={`/dashboard/admin/transactions?${new URLSearchParams({ ...(status ? { status } : {}), page: String(page + 1) })}`}>Next →</Link> : null}
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}

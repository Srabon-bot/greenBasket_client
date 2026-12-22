import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Coupon, Paged } from "@/lib/dashboard-types";
import { ApiError } from "@/components/dashboard/DashShell";

export default async function AdminCouponsPage() {
  await requireRole("admin", "/dashboard/admin/coupons");
  const result = await serverGet<Paged<Coupon>>("/admin/coupons?limit=60");

  return (
    <div className="dash-stack">
      <div className="section-head">
        <h2>Coupons</h2>
        <Link href="/dashboard/admin/coupons/new" className="btn btn-solid">+ New coupon</Link>
      </div>
      {!result.ok ? (
        <ApiError message={result.error} retryHref="/dashboard/admin/coupons" />
      ) : result.data.items.length === 0 ? (
        <div className="empty-inline">No coupons yet.</div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Code</th><th>Discount</th><th>Min spend</th><th>Limits</th><th>Ends</th><th>Active</th><th>Action</th></tr>
            </thead>
            <tbody>
              {result.data.items.map((coupon) => (
                <tr key={coupon.id}>
                  <td data-label="Code"><b>{coupon.code}</b></td>
                  <td data-label="Discount">{coupon.type === "percent" ? `${coupon.value}%` : `৳${coupon.amount}`}{coupon.cap ? ` (cap ৳${coupon.cap})` : ""}</td>
                  <td data-label="Min spend">৳{coupon.minSpend}</td>
                  <td data-label="Limits">{coupon.usageLimit ?? "∞"} total · {coupon.perUserLimit}/user</td>
                  <td data-label="Ends">{coupon.endsAt ? new Date(coupon.endsAt).toLocaleDateString("en-GB") : <span className="muted">No end</span>}</td>
                  <td data-label="Active"><span className={`chip ${coupon.active ? "pay-paid" : "pay-failed"}`}>{coupon.active ? "active" : "off"}</span></td>
                  <td data-label="Action"><Link href={`/dashboard/admin/coupons/${coupon.id}`} className="auth-link">Edit</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

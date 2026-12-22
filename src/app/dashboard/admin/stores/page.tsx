import Link from "next/link";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Store } from "@/lib/catalog";
import type { Paged } from "@/lib/dashboard-types";
import { ApiError } from "@/components/dashboard/DashShell";

type AdminStore = Store & { status?: string; managerId?: string | null };

export default async function AdminStoresPage() {
  await requireRole("admin", "/dashboard/admin/stores");
  const result = await serverGet<Paged<AdminStore>>("/admin/stores?limit=60");

  return (
    <div className="dash-stack">
      <div className="section-head">
        <h2>Stores</h2>
        <Link href="/dashboard/admin/stores/new" className="btn btn-solid">+ New store</Link>
      </div>

      {!result.ok ? (
        <ApiError message={result.error} retryHref="/dashboard/admin/stores" />
      ) : result.data.items.length === 0 ? (
        <div className="empty-inline">No stores yet. Create the first one.</div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Store</th><th>Area</th><th>Phone</th><th>Delivery</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {result.data.items.map((store) => (
                <tr key={store.id}>
                  <td data-label="Store"><b>{store.name}</b><span className="muted block small">/{store.slug}</span></td>
                  <td data-label="Area">{store.area || "—"}</td>
                  <td data-label="Phone">{store.phone || "—"}</td>
                  <td data-label="Delivery">৳{store.deliveryFee ?? 0}</td>
                  <td data-label="Status"><span className={`chip ${store.status === "inactive" ? "pay-failed" : "pay-paid"}`}>{store.status ?? "active"}</span></td>
                  <td data-label="Action"><Link href={`/dashboard/admin/stores/${store.id}`} className="auth-link">Edit</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

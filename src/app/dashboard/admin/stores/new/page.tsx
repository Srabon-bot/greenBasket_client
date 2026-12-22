import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Paged, Profile } from "@/lib/dashboard-types";
import { AdminStoreForm } from "@/components/dashboard/AdminStoreForm";
import { ApiError } from "@/components/dashboard/DashShell";

export default async function NewStorePage() {
  await requireRole("admin", "/dashboard/admin/stores/new");
  const managers = await serverGet<Paged<Profile>>("/admin/managers?limit=60");

  return (
    <div className="dash-stack">
      <h2>New store</h2>
      {!managers.ok ? (
        <ApiError message={managers.error} retryHref="/dashboard/admin/stores/new" />
      ) : (
        <AdminStoreForm managers={managers.data.items} />
      )}
    </div>
  );
}

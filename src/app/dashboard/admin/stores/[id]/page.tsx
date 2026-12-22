import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Store } from "@/lib/catalog";
import type { Paged } from "@/lib/dashboard-types";
import { AdminStoreForm } from "@/components/dashboard/AdminStoreForm";
import { ApiError } from "@/components/dashboard/DashShell";

type Params = Promise<{ id: string }>;
type AdminStore = Store & { status?: string; managerId?: string | null };

export default async function EditStorePage({ params }: { params: Params }) {
  await requireRole("admin", "/dashboard/admin/stores");
  const { id } = await params;
  // There is no admin single-store endpoint; the admin list is small.
  const stores = await serverGet<Paged<AdminStore>>("/admin/stores?limit=60");
  if (!stores.ok) return <ApiError message={stores.error} retryHref="/dashboard/admin/stores" />;
  const store = stores.data.items.find((item) => item.id === id);
  if (!store) return <ApiError message="Store not found." retryHref="/dashboard/admin/stores" />;

  return (
    <div className="dash-stack">
      <h2>Edit “{store.name}”</h2>
      <AdminStoreForm store={store} managers={[]} />
    </div>
  );
}

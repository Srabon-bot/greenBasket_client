import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Store } from "@/lib/catalog";
import { StoreForm } from "@/components/dashboard/StoreForm";
import { ApiError } from "@/components/dashboard/DashShell";

export default async function ManagerStorePage() {
  await requireRole("manager", "/dashboard/manager/store");
  const store = await serverGet<{ hasStore: boolean; store: Store | null }>("/manager/store");

  return (
    <div className="dash-stack">
      <h2>My store</h2>
      {!store.ok ? (
        <ApiError message={store.error} retryHref="/dashboard/manager/store" />
      ) : !store.data.store ? (
        <div className="panel notice">No store is assigned to your account yet. Ask an administrator to assign one.</div>
      ) : (
        <StoreForm store={store.data.store} />
      )}
    </div>
  );
}

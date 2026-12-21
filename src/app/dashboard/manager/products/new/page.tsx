import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Category } from "@/lib/dashboard-types";
import type { Store } from "@/lib/catalog";
import { ProductForm } from "@/components/dashboard/ProductForm";
import { ApiError } from "@/components/dashboard/DashShell";

export default async function NewProductPage() {
  await requireRole("manager", "/dashboard/manager/products/new");
  const [categories, store] = await Promise.all([
    serverGet<{ items: Category[] }>("/categories"),
    serverGet<{ hasStore: boolean; store: Store | null }>("/manager/store"),
  ]);

  if (!categories.ok) return <ApiError message={categories.error} retryHref="/dashboard/manager/products/new" />;
  if (!store.ok || !store.data.store) {
    return <ApiError message="No store is assigned to your account yet." retryHref="/dashboard/manager" />;
  }

  return (
    <div className="dash-stack">
      <h2>Add a product</h2>
      <ProductForm categories={categories.data.items} storeName={store.data.store.name} />
    </div>
  );
}

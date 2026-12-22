import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Category } from "@/lib/dashboard-types";
import { CategoryManager } from "@/components/dashboard/CategoryManager";
import { ApiError } from "@/components/dashboard/DashShell";

export default async function AdminCategoriesPage() {
  await requireRole("admin", "/dashboard/admin/categories");
  const categories = await serverGet<{ items: Category[] }>("/categories");

  return (
    <div className="dash-stack">
      <h2>Categories</h2>
      {!categories.ok ? (
        <ApiError message={categories.error} retryHref="/dashboard/admin/categories" />
      ) : (
        <CategoryManager categories={categories.data.items} />
      )}
    </div>
  );
}

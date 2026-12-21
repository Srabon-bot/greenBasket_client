import { notFound } from "next/navigation";
import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Category } from "@/lib/dashboard-types";
import type { Product, Store } from "@/lib/catalog";
import { ProductForm } from "@/components/dashboard/ProductForm";
import { ApiError } from "@/components/dashboard/DashShell";

type Params = Promise<{ id: string }>;

export default async function EditProductPage({ params }: { params: Params }) {
  await requireRole("manager", "/dashboard/manager/products");
  const { id } = await params;
  const [product, categories, store] = await Promise.all([
    serverGet<Product>(`/manager/products/${encodeURIComponent(id)}`),
    serverGet<{ items: Category[] }>("/categories"),
    serverGet<{ hasStore: boolean; store: Store | null }>("/manager/store"),
  ]);

  if (!product.ok) {
    if (product.status === 404) notFound();
    return <ApiError message={product.error} retryHref="/dashboard/manager/products" />;
  }
  if (!categories.ok) return <ApiError message={categories.error} retryHref={`/dashboard/manager/products/${id}`} />;
  if (!store.ok || !store.data.store) return <ApiError message="No store is assigned to your account yet." />;

  return (
    <div className="dash-stack">
      <h2>Edit “{product.data.name}”</h2>
      <ProductForm categories={categories.data.items} storeName={store.data.store.name} product={product.data} />
    </div>
  );
}

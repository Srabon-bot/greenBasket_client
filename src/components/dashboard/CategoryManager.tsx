"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Category } from "@/lib/dashboard-types";

/** Inline category CRUD: add, rename/reorder and delete. */
export function CategoryManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setAdding(true);
    try {
      await apiRequest("/admin/categories", {
        method: "POST",
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          order: Number(data.get("order") ?? 0) || 0,
        }),
      });
      toast.success("Category added");
      form.reset();
      router.refresh();
    } catch (error) {
      toast.error("Could not add category", { description: error instanceof Error ? error.message : undefined });
    } finally {
      setAdding(false);
    }
  }

  async function save(category: Category, form: HTMLFormElement) {
    const data = new FormData(form);
    setBusyId(category.id);
    try {
      await apiRequest(`/admin/categories/${category.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          order: Number(data.get("order") ?? 0) || 0,
        }),
      });
      toast.success("Category updated");
      router.refresh();
    } catch (error) {
      toast.error("Could not update category", { description: error instanceof Error ? error.message : undefined });
    } finally {
      setBusyId(null);
    }
  }

  async function remove(category: Category) {
    if (!window.confirm(`Delete category "${category.name}"? Products keep their old category slug.`)) return;
    setBusyId(category.id);
    try {
      await apiRequest(`/admin/categories/${category.id}`, { method: "DELETE" });
      toast.success("Category deleted");
      router.refresh();
    } catch (error) {
      toast.error("Could not delete category", { description: error instanceof Error ? error.message : undefined });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="dash-stack">
      <form className="panel dash-form" onSubmit={create}>
        <h3>Add a category</h3>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="cat-name">Name</label>
            <input id="cat-name" name="name" minLength={2} maxLength={80} required />
          </div>
          <div className="field">
            <label htmlFor="cat-order">Sort order</label>
            <input id="cat-order" name="order" type="number" min="0" step="1" defaultValue={0} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-solid" disabled={adding}>{adding ? "Adding…" : "Add category"}</button>
        </div>
      </form>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Slug</th><th>Products</th><th>Order</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td data-label="Name">
                  <form id={`cat-${category.id}`} onSubmit={(e) => { e.preventDefault(); save(category, e.currentTarget); }}>
                    <input name="name" defaultValue={category.name} minLength={2} maxLength={80} className="inline-input" aria-label={`Name of ${category.name}`} />
                  </form>
                </td>
                <td data-label="Slug"><code>{category.slug}</code></td>
                <td data-label="Products">{category.productCount ?? "—"}</td>
                <td data-label="Order">
                  <input form={`cat-${category.id}`} name="order" type="number" min="0" step="1" defaultValue={category.order} className="inline-input narrow" aria-label={`Sort order of ${category.name}`} />
                </td>
                <td data-label="Actions">
                  <div className="row-actions">
                    <button type="submit" form={`cat-${category.id}`} className="auth-link as-link" disabled={busyId === category.id}>Save</button>
                    <button type="button" className="line-remove" onClick={() => remove(category)} disabled={busyId === category.id}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

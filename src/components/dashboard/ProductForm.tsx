"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Category } from "@/lib/dashboard-types";
import type { Product } from "@/lib/catalog";

type Values = {
  name: string;
  description: string;
  category: string;
  unit: string;
  price: string;
  discountPrice: string;
  stock: string;
  lowStockAt: string;
  image: string;
};

function initialValues(product?: Product): Values {
  return {
    name: product?.name ?? "",
    description: product?.description ?? "",
    category: product?.category ?? "",
    unit: product?.unit ?? "pc",
    price: product ? String(product.price) : "",
    discountPrice: product?.discountPrice != null ? String(product.discountPrice) : "",
    stock: product ? String(product.stock) : "",
    lowStockAt: product ? String(product.lowStockAt) : "5",
    image: product?.image ?? "",
  };
}

/** Create or edit one of the manager's own products (server re-checks ownership). */
export function ProductForm({
  categories,
  storeName,
  product,
}: {
  categories: Category[];
  storeName: string;
  product?: Product;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() => initialValues(product));
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [busy, setBusy] = useState(false);
  const editing = Boolean(product);

  function set<K extends keyof Values>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) next.name = "Name must be at least 2 characters.";
    if (values.description.trim().length < 5) next.description = "Description must be at least 5 characters.";
    if (!values.category) next.category = "Pick a category.";
    if (!values.unit.trim()) next.unit = "Unit is required (e.g. kg, pc, 500g).";
    const price = Number(values.price);
    if (!Number.isFinite(price) || price <= 0) next.price = "Price must be a positive number.";
    const discount = values.discountPrice ? Number(values.discountPrice) : undefined;
    if (discount !== undefined && (!Number.isFinite(discount) || discount <= 0)) next.discountPrice = "Discount price must be positive or empty.";
    if (discount !== undefined && discount >= price) next.discountPrice = "Discount price must be lower than the price.";
    const stock = Number(values.stock);
    if (!Number.isInteger(stock) || stock < 0) next.stock = "Stock must be a whole number, 0 or more.";
    if (values.image && !/^https?:\/\//.test(values.image)) next.image = "Image must be an http(s) URL.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      name: values.name.trim(),
      description: values.description.trim(),
      category: values.category,
      unit: values.unit.trim(),
      price,
      discountPrice: discount ?? null,
      stock,
      lowStockAt: Number(values.lowStockAt) || 5,
      image: values.image.trim() || null,
    };

    setBusy(true);
    try {
      if (editing) {
        await apiRequest(`/manager/products/${product!.id}`, { method: "PATCH", body: JSON.stringify(payload) });
        toast.success("Product updated");
      } else {
        await apiRequest("/manager/products", { method: "POST", body: JSON.stringify(payload) });
        toast.success("Product added");
      }
      router.push("/dashboard/manager/products");
      router.refresh();
    } catch (error) {
      toast.error(editing ? "Could not update product" : "Could not add product", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel dash-form" onSubmit={submit} noValidate>
      <p className="muted" style={{ margin: "0 0 8px" }}>Store: <b>{storeName}</b></p>

      <div className="field">
        <label htmlFor="p-name">Product name</label>
        <input id="p-name" value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} />
        {errors.name ? <p className="field-error">{errors.name}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="p-desc">Description</label>
        <textarea id="p-desc" rows={3} value={values.description} onChange={(e) => set("description", e.target.value)} aria-invalid={Boolean(errors.description)} />
        {errors.description ? <p className="field-error">{errors.description}</p> : null}
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="p-cat">Category</label>
          <select id="p-cat" value={values.category} onChange={(e) => set("category", e.target.value)} aria-invalid={Boolean(errors.category)}>
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>{category.name}</option>
            ))}
          </select>
          {errors.category ? <p className="field-error">{errors.category}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="p-unit">Unit</label>
          <input id="p-unit" value={values.unit} onChange={(e) => set("unit", e.target.value)} placeholder="kg, pc, 500g…" aria-invalid={Boolean(errors.unit)} />
          {errors.unit ? <p className="field-error">{errors.unit}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="p-price">Price (৳)</label>
          <input id="p-price" type="number" min="0" step="0.01" inputMode="decimal" value={values.price} onChange={(e) => set("price", e.target.value)} aria-invalid={Boolean(errors.price)} />
          {errors.price ? <p className="field-error">{errors.price}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="p-discount">Discount price (৳)</label>
          <input id="p-discount" type="number" min="0" step="0.01" inputMode="decimal" value={values.discountPrice} onChange={(e) => set("discountPrice", e.target.value)} placeholder="optional" aria-invalid={Boolean(errors.discountPrice)} />
          {errors.discountPrice ? <p className="field-error">{errors.discountPrice}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="p-stock">Stock quantity</label>
          <input id="p-stock" type="number" min="0" step="1" inputMode="numeric" value={values.stock} onChange={(e) => set("stock", e.target.value)} aria-invalid={Boolean(errors.stock)} />
          {errors.stock ? <p className="field-error">{errors.stock}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="p-low">Low stock alert at</label>
          <input id="p-low" type="number" min="0" step="1" inputMode="numeric" value={values.lowStockAt} onChange={(e) => set("lowStockAt", e.target.value)} />
        </div>
      </div>

      <div className="field">
        <label htmlFor="p-image">Image URL</label>
        <input id="p-image" value={values.image} onChange={(e) => set("image", e.target.value)} placeholder="https://…" aria-invalid={Boolean(errors.image)} />
        {errors.image ? <p className="field-error">{errors.image}</p> : null}
        {values.image && !errors.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={values.image} alt="Product preview" className="image-preview" />
        ) : null}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-solid" disabled={busy}>
          {busy ? "Saving…" : editing ? "Save changes" : "Add product"}
        </button>
        <button type="button" className="btn btn-line" onClick={() => router.back()} disabled={busy}>
          Cancel
        </button>
      </div>
    </form>
  );
}

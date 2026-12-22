"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Store } from "@/lib/catalog";
import type { Profile } from "@/lib/dashboard-types";

/** Admin create/edit for a store, including manager assignment and status. */
export function AdminStoreForm({
  store,
  managers,
}: {
  store?: Store & { status?: string; managerId?: string | null };
  managers: Profile[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const editing = Boolean(store);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const num = (key: string) => (form.get(key) ? Number(form.get(key)) : undefined);

    const payload: Record<string, unknown> = {
      name: text("name"),
      description: text("description"),
      area: text("area"),
      address: text("address"),
      phone: text("phone"),
      deliveryFee: num("deliveryFee") ?? 0,
      freeDeliveryOver: form.get("freeDeliveryOver") ? Number(form.get("freeDeliveryOver")) : null,
    };
    if (editing) payload.status = text("status") || "active";
    const managerId = text("managerId");
    if (!editing) payload.managerId = managerId || null;
    if (String(payload.name ?? "").length < 2) {
      toast.error("Store name must be at least 2 characters.");
      return;
    }

    setBusy(true);
    try {
      if (editing) {
        await apiRequest(`/admin/stores/${store!.id}`, { method: "PATCH", body: JSON.stringify(payload) });
        toast.success("Store updated");
        router.push("/dashboard/admin/stores");
      } else {
        await apiRequest("/admin/stores", { method: "POST", body: JSON.stringify(payload) });
        toast.success("Store created");
        router.push("/dashboard/admin/stores");
      }
      router.refresh();
    } catch (error) {
      toast.error(editing ? "Could not update store" : "Could not create store", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function deactivate() {
    if (!store || !window.confirm(`Deactivate "${store.name}"? It disappears from the public shop.`)) return;
    setBusy(true);
    try {
      await apiRequest(`/admin/stores/${store.id}`, { method: "DELETE" });
      toast.success("Store deactivated");
      router.push("/dashboard/admin/stores");
      router.refresh();
    } catch (error) {
      toast.error("Could not deactivate store", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel dash-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="as-name">Store name</label>
        <input id="as-name" name="name" defaultValue={store?.name ?? ""} minLength={2} maxLength={120} required />
      </div>
      <div className="field">
        <label htmlFor="as-desc">Description</label>
        <textarea id="as-desc" name="description" rows={2} maxLength={1000} defaultValue={store?.description ?? ""} />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="as-area">Area</label>
          <input id="as-area" name="area" defaultValue={store?.area ?? ""} />
        </div>
        <div className="field">
          <label htmlFor="as-phone">Phone</label>
          <input id="as-phone" name="phone" defaultValue={store?.phone ?? ""} inputMode="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="as-address">Address</label>
        <input id="as-address" name="address" defaultValue={store?.address ?? ""} />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="as-fee">Delivery fee (৳)</label>
          <input id="as-fee" name="deliveryFee" type="number" min="0" step="1" defaultValue={store?.deliveryFee ?? 60} />
        </div>
        <div className="field">
          <label htmlFor="as-free">Free delivery over (৳)</label>
          <input id="as-free" name="freeDeliveryOver" type="number" min="0" step="1" defaultValue={store?.freeDeliveryOver ?? ""} placeholder="optional" />
        </div>
      </div>
      {editing ? (
        <div className="field">
          <label htmlFor="as-status">Status</label>
          <select id="as-status" name="status" defaultValue={(store as { status?: string })?.status ?? "active"}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      ) : (
        <div className="field">
          <label htmlFor="as-manager">Assign store manager</label>
          <select id="as-manager" name="managerId" defaultValue="">
            <option value="">No manager yet</option>
            {managers.map((manager) => (
              <option key={manager.id} value={manager.id}>
                {manager.name || manager.email}{manager.storeName ? ` (currently ${manager.storeName})` : ""}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-solid" disabled={busy}>{busy ? "Saving…" : editing ? "Save store" : "Create store"}</button>
        {editing && (store as { status?: string })?.status !== "inactive" ? (
          <button type="button" className="btn btn-line danger" onClick={deactivate} disabled={busy}>Deactivate</button>
        ) : null}
      </div>
    </form>
  );
}

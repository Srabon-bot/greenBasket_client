"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Store } from "@/lib/catalog";

/** Edits the manager's own store; the API scopes it by the session's storeId. */
export function StoreForm({ store }: { store: Store }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? "").trim(),
      description: String(form.get("description") ?? "").trim(),
      area: String(form.get("area") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      deliveryFee: Number(form.get("deliveryFee") ?? 0),
      freeDeliveryOver: form.get("freeDeliveryOver") ? Number(form.get("freeDeliveryOver")) : null,
    };
    setBusy(true);
    try {
      await apiRequest("/manager/store", { method: "PATCH", body: JSON.stringify(payload) });
      toast.success("Store updated");
      router.refresh();
    } catch (error) {
      toast.error("Could not update store", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel dash-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="s-name">Store name</label>
        <input id="s-name" name="name" defaultValue={store.name} required minLength={2} />
      </div>
      <div className="field">
        <label htmlFor="s-desc">Description</label>
        <textarea id="s-desc" name="description" rows={3} defaultValue={store.description ?? ""} />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="s-area">Area</label>
          <input id="s-area" name="area" defaultValue={store.area ?? ""} placeholder="Dhanmondi" />
        </div>
        <div className="field">
          <label htmlFor="s-phone">Phone</label>
          <input id="s-phone" name="phone" defaultValue={store.phone ?? ""} inputMode="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="s-address">Address</label>
        <input id="s-address" name="address" defaultValue={store.address ?? ""} />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="s-fee">Delivery fee (৳)</label>
          <input id="s-fee" name="deliveryFee" type="number" min="0" step="1" defaultValue={store.deliveryFee ?? 0} />
        </div>
        <div className="field">
          <label htmlFor="s-free">Free delivery over (৳)</label>
          <input id="s-free" name="freeDeliveryOver" type="number" min="0" step="1" defaultValue={store.freeDeliveryOver ?? ""} placeholder="optional" />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-solid" disabled={busy}>{busy ? "Saving…" : "Save store"}</button>
      </div>
    </form>
  );
}

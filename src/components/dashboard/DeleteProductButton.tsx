"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";

/** Delete with a confirm step; the table refreshes from the server after. */
export function DeleteProductButton({ productId, name }: { productId: string; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleDelete() {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await apiRequest(`/manager/products/${productId}`, { method: "DELETE" });
      toast.success("Product deleted");
      router.refresh();
    } catch (error) {
      toast.error("Could not delete product", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" className="line-remove" onClick={handleDelete} disabled={busy}>
      {busy ? "Deleting…" : "Delete"}
    </button>
  );
}

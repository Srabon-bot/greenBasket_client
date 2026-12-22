"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Order } from "@/lib/order-types";

/** Cancel is only offered before dispatch; the API answers 409 after that. */
export function CancelOrderButton({ order }: { order: Order }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function cancel() {
    if (!window.confirm(`Cancel order ${order.orderNumber}? Stock is returned to the store.`)) return;
    setBusy(true);
    try {
      await apiRequest(`/orders/${order.id}/cancel`, { method: "POST" });
      toast.success("Order cancelled");
      router.refresh();
    } catch (error) {
      toast.error("Could not cancel order", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" className="btn btn-line danger" onClick={cancel} disabled={busy}>
      {busy ? "Cancelling…" : "Cancel order"}
    </button>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import { ORDER_STATUS_LABELS, ORDER_TRANSITIONS } from "@/lib/dashboard-types";

/** Offers only the legal next statuses; the API rejects anything else with 409. */
export function OrderStatusControl({
  orderId,
  orderNumber,
  status,
}: {
  orderId: string;
  orderNumber: string;
  status: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const next = ORDER_TRANSITIONS[status] ?? [];

  if (next.length === 0) return <span className="muted small">No further steps</span>;

  async function move(to: string) {
    setBusy(true);
    try {
      await apiRequest(`/manager/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: to }),
      });
      toast.success(`${orderNumber} → ${ORDER_STATUS_LABELS[to] ?? to}`);
      router.refresh();
    } catch (error) {
      toast.error("Status not updated", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="status-control">
      {next.map((to) => (
        <button
          key={to}
          type="button"
          className={`btn ${to === "cancelled" ? "btn-line danger" : "btn-solid"} btn-xs`}
          disabled={busy}
          onClick={() => move(to)}
        >
          {ORDER_STATUS_LABELS[to] ?? to}
        </button>
      ))}
    </div>
  );
}

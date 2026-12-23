"use client";

import { useState } from "react";
import { toast } from "sonner";
import { initiatePayment } from "@/lib/order-api";

/** Re-opens the gateway for an online order that is still unpaid. */
export function PayNowButton({ orderId }: { orderId: string }) {
  const [busy, setBusy] = useState(false);

  async function pay() {
    setBusy(true);
    try {
      const session = await initiatePayment(orderId);
      window.location.assign(session.gatewayUrl);
    } catch (error) {
      toast.error("Could not open the payment page", {
        description: error instanceof Error ? error.message : undefined,
      });
      setBusy(false);
    }
  }

  return (
    <button type="button" className="btn btn-solid" onClick={pay} disabled={busy}>
      {busy ? "Opening gateway…" : "Pay now"}
    </button>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { bulkAddMessage, reorderOrder } from "@/lib/lists-api";

/** Rebuilds this order's basket at current prices/stock (server re-checks). */
export function ReorderButton({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function handle() {
    setBusy(true);
    try {
      const result = await reorderOrder(orderId);
      if (result.added === 0) {
        toast.error("Nothing could be added", {
          description: "These items are currently unavailable or out of stock.",
        });
      } else {
        toast.success("Order rebuilt in your basket", { description: bulkAddMessage(result) });
        setDone(true);
      }
      router.refresh();
    } catch (error) {
      toast.error("Could not rebuild this order", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <Link href="/cart" className="btn btn-solid">
        View basket
      </Link>
    );
  }

  return (
    <button type="button" className="btn btn-line" onClick={handle} disabled={busy}>
      {busy ? "Adding…" : "Buy again"}
    </button>
  );
}

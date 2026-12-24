"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ProductCard } from "@/components/shop/ProductCard";
import { addBuyAgainToCart, bulkAddMessage, type BuyAgainItem } from "@/lib/lists-api";

/**
 * "Buy again" rail for the customer account: usual quantities from real
 * purchase history, one button to rebuild the usual basket. Individual
 * cards keep the standard Add (qty 1) behaviour.
 */
export function BuyAgainRail({ items }: { items: BuyAgainItem[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function addUsuals() {
    setBusy(true);
    try {
      const result = await addBuyAgainToCart();
      if (result.added === 0) {
        toast.error("Nothing could be added", {
          description: "Your usual items are currently unavailable or out of stock.",
        });
      } else {
        toast.success("Usual basket added", { description: bulkAddMessage(result) });
      }
      router.refresh();
    } catch (error) {
      toast.error("Could not add your usuals", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  if (items.length === 0) return null;

  const dueCount = items.filter((item) => item.dueNow).length;

  return (
    <section aria-labelledby="buy-again-title">
      <div className="section-head">
        <div>
          <h2 id="buy-again-title">Buy again</h2>
          <p className="muted" style={{ margin: "2px 0 0", fontSize: 14 }}>
            Your usual quantities from past orders
            {dueCount > 0 ? ` · ${dueCount} likely due for a restock` : ""}.
          </p>
        </div>
        <button type="button" className="btn btn-solid" onClick={addUsuals} disabled={busy}>
          {busy ? "Adding…" : "Add usual basket"}
        </button>
      </div>
      <div className="product-grid cols-4">
        {items.slice(0, 8).map((item) => (
          <div key={item.product.id}>
            <ProductCard product={item.product} />
            <p className="muted" style={{ margin: "6px 2px 0", fontSize: 13 }}>
              Usually ×{item.usualQty} · bought {item.timesBought}×
              {item.dueNow ? " · due now" : item.intervalDays ? ` · every ~${item.intervalDays} days` : ""}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

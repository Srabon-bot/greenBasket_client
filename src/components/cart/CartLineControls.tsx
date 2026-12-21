"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { removeCartItem, setCartQty } from "@/lib/cart-api";

export function CartLineControls({
  productId,
  qty,
  stock,
  name,
}: {
  productId: string;
  qty: number;
  stock: number;
  name: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<{ warning?: string }>, success: string) {
    setBusy(true);
    try {
      const cart = await action();
      if (cart.warning) toast.warning("Stock limit", { description: cart.warning });
      else toast.success(success);
      router.refresh();
    } catch (error) {
      toast.error("Cart update failed", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="line-controls">
      <div className="qty-stepper" role="group" aria-label={`Quantity for ${name}`}>
        <button
          type="button"
          aria-label={`Decrease ${name}`}
          disabled={busy}
          onClick={() =>
            run(
              () => setCartQty(productId, qty - 1),
              qty - 1 <= 0 ? `${name} removed` : `${name} × ${qty - 1}`,
            )
          }
        >
          −
        </button>
        <span aria-live="polite">{qty}</span>
        <button
          type="button"
          aria-label={`Increase ${name}`}
          disabled={busy || qty >= stock}
          title={qty >= stock ? "No more stock available" : undefined}
          onClick={() => run(() => setCartQty(productId, qty + 1), `${name} × ${qty + 1}`)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="line-remove"
        disabled={busy}
        onClick={() => run(() => removeCartItem(productId), `${name} removed`)}
      >
        Remove
      </button>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { applyCoupon, clearCart } from "@/lib/cart-api";

export function CouponForm({ appliedCode }: { appliedCode: string | null }) {
  const router = useRouter();
  const [code, setCode] = useState(appliedCode ?? "");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const cart = await applyCoupon(code.trim() || undefined);
      if (code.trim()) toast.success(`Coupon ${cart.couponCode ?? code.trim()} applied`);
      else toast.success("Coupon removed");
      router.refresh();
    } catch (error) {
      toast.error("Coupon not applied", {
        description: error instanceof Error ? error.message : "Check the code and try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="coupon-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="coupon">Coupon code</label>
      <input
        id="coupon"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        placeholder="Coupon code"
        autoComplete="off"
      />
      <button type="submit" className="btn btn-line" disabled={busy}>
        {busy ? "Checking…" : appliedCode ? "Update" : "Apply"}
      </button>
      {appliedCode ? (
        <button
          type="button"
          className="line-remove"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await applyCoupon(undefined);
              setCode("");
              toast.success("Coupon removed");
              router.refresh();
            } catch (error) {
              toast.error("Could not remove coupon", {
                description: error instanceof Error ? error.message : undefined,
              });
            } finally {
              setBusy(false);
            }
          }}
        >
          Remove
        </button>
      ) : null}
    </form>
  );
}

export function ClearCartButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      className="btn btn-line"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await clearCart();
          toast.success("Cart cleared");
          router.refresh();
        } catch (error) {
          toast.error("Could not clear the cart", {
            description: error instanceof Error ? error.message : undefined,
          });
        } finally {
          setBusy(false);
        }
      }}
    >
      {busy ? "Clearing…" : "Clear cart"}
    </button>
  );
}

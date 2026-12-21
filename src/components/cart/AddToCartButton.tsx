"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { addToCart } from "@/lib/cart-api";

/** Adds a product to the signed-in customer's cart (server re-checks stock). */
export function AddToCartButton({
  productId,
  stock,
  label = "Add to cart",
}: {
  productId: string;
  stock: number;
  label?: string;
}) {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleAdd() {
    if (!session?.user) {
      toast.error("Sign in to add items to your cart.");
      router.push(`/login?next=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    setLoading(true);
    try {
      const cart = await addToCart(productId);
      toast.success("Added to your basket", {
        description: cart.warning || `${cart.totalQuantity} item${cart.totalQuantity === 1 ? "" : "s"} in your cart now.`,
      });
      router.refresh();
    } catch (error) {
      toast.error("Could not add to cart", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      className="btn btn-solid add-btn"
      onClick={handleAdd}
      disabled={stock <= 0 || loading}
    >
      {stock <= 0 ? "Out of stock" : loading ? "Adding…" : label}
    </button>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { CART_UPDATED_EVENT, fetchCartCount } from "@/lib/cart-api";

/** Live navbar badge: refetches on sign-in/out and after any cart mutation. */
export function CartCount() {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const role = (session?.user as { role?: string } | undefined)?.role;
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      // The cart API is customer-only; staff roles would just spam 403s.
      const next = userId && role !== "admin" && role !== "manager" ? await fetchCartCount() : 0;
      if (!cancelled) setCount(next);
    }
    void load();
    const onUpdate = () => void load();
    window.addEventListener(CART_UPDATED_EVENT, onUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener(CART_UPDATED_EVENT, onUpdate);
    };
  }, [userId, role]);

  return (
    <span className="cart-count" aria-label={`${count} items in cart`}>
      {count}
    </span>
  );
}

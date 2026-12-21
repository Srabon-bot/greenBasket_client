import { authClient } from "./auth-client";
import type { CartView } from "./cart-types";

/**
 * Browser cart calls. The API authorizes with a short-lived Better Auth JWT
 * (role and stock are re-checked server-side on every request).
 */
export const CART_UPDATED_EVENT = "cart:updated";

function apiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL || "https://greenbasket-server-rho.vercel.app"
  ).replace(/\/$/, "");
}

async function accessToken(): Promise<string | null> {
  const result = await authClient.token();
  return result.data?.token ?? null;
}

async function cartRequest(
  path: string,
  init: RequestInit = {},
): Promise<CartView> {
  const token = await accessToken();
  if (!token) throw new Error("Please sign in to use your cart.");

  const response = await fetch(`${apiBase()}/api${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const body = (await response.json().catch(() => null)) as
    | (CartView & { error?: string })
    | null;
  if (!response.ok) {
    throw new Error(body?.error || `Cart request failed (${response.status}).`);
  }
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
  return body as CartView;
}

export function addToCart(productId: string, qty = 1): Promise<CartView> {
  return cartRequest("/cart/items", {
    method: "POST",
    body: JSON.stringify({ productId, qty }),
  });
}

export function setCartQty(productId: string, qty: number): Promise<CartView> {
  return cartRequest(`/cart/items/${productId}`, {
    method: "PATCH",
    body: JSON.stringify({ qty }),
  });
}

export function removeCartItem(productId: string): Promise<CartView> {
  return cartRequest(`/cart/items/${productId}`, { method: "DELETE" });
}

export function clearCart(): Promise<CartView> {
  return cartRequest("/cart", { method: "DELETE" });
}

/** Apply (or, with no code, re-price) the cart against a coupon. */
export function applyCoupon(couponCode?: string): Promise<CartView> {
  return cartRequest("/cart/validate", {
    method: "POST",
    body: JSON.stringify(couponCode ? { couponCode } : {}),
  });
}

/** Read-only fetch for the navbar badge. */
export async function fetchCartCount(): Promise<number> {
  const token = await accessToken();
  if (!token) return 0;
  try {
    const response = await fetch(`${apiBase()}/api/cart`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!response.ok) return 0;
    const body = (await response.json()) as CartView;
    return body.totalQuantity ?? 0;
  } catch {
    return 0;
  }
}

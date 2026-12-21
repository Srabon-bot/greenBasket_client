import { apiBase, clientAccessToken } from "./client-api";
import type { PlaceOrderInput, PlaceOrderResult } from "./order-types";

/**
 * Places an order for the signed-in customer. The server freezes prices,
 * reserves stock atomically and clears the cart; a repeat submit with the
 * same cart returns the existing order (`duplicated: true`).
 */
export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const token = await clientAccessToken();
  if (!token) throw new Error("Please sign in to place your order.");

  const response = await fetch(`${apiBase()}/api/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });
  const body = (await response.json().catch(() => null)) as
    | (PlaceOrderResult & { error?: string })
    | null;
  if (!response.ok) {
    throw new Error(body?.error || `The order could not be placed (${response.status}).`);
  }
  window.dispatchEvent(new Event("cart:updated"));
  return body as PlaceOrderResult;
}

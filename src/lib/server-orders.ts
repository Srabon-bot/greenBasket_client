import { getServerAccessToken, serverApiUrl } from "./server-api";
import type { OrderDetail, OrderList } from "./order-types";

async function serverGet<T>(path: string): Promise<
  { ok: true; data: T } | { ok: false; error: string }
> {
  const token = await getServerAccessToken();
  if (!token) return { ok: false, error: "You need to sign in first." };
  try {
    const response = await fetch(`${serverApiUrl()}/api${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return { ok: false, error: `The orders API responded ${response.status}.` };
    return { ok: true, data: (await response.json()) as T };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Network error" };
  }
}

/** The signed-in customer's orders, newest first. */
export async function fetchServerOrders(page = 1): Promise<
  { ok: true; data: OrderList } | { ok: false; error: string }
> {
  return serverGet<OrderList>(`/orders?page=${page}`);
}

/** One order with its status events; null when it does not exist or is not yours. */
export async function fetchServerOrder(id: string): Promise<OrderDetail | null> {
  const result = await serverGet<OrderDetail>(`/orders/${encodeURIComponent(id)}`);
  return result.ok ? result.data : null;
}

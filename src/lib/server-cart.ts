import { getServerAccessToken, serverApiUrl } from "./server-api";
import type { CartView } from "./cart-types";

/** Cart for the signed-in user, fetched with a server-minted JWT. */
export async function fetchServerCart(): Promise<
  { ok: true; cart: CartView } | { ok: false; error: string }
> {
  const token = await getServerAccessToken();
  if (!token) return { ok: false, error: "You need to sign in to see your cart." };
  try {
    const response = await fetch(`${serverApiUrl()}/api/cart`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return { ok: false, error: `The cart API responded ${response.status}.` };
    return { ok: true, cart: (await response.json()) as CartView };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Network error",
    };
  }
}

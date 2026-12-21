import { getServerAccessToken, serverApiUrl } from "./server-api";

export type ServerResult<T> = { ok: true; data: T } | { ok: false; error: string; status?: number };

/**
 * Authenticated server-side API call for Server Components. Returns a
 * readable error instead of throwing, so pages render an error panel.
 */
export async function serverGet<T>(path: string): Promise<ServerResult<T>> {
  const token = await getServerAccessToken();
  if (!token) return { ok: false, error: "You need to sign in first.", status: 401 };
  try {
    const response = await fetch(`${serverApiUrl()}/api${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    const body = (await response.json().catch(() => null)) as
      | (T & { error?: string })
      | null;
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: body?.error || `The API responded ${response.status}.`,
      };
    }
    return { ok: true, data: body as T };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Network error" };
  }
}

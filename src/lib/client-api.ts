import { authClient } from "./auth-client";

/**
 * Shared browser-side plumbing for authenticated API calls: the base URL and
 * a short-lived Better Auth JWT. The API re-verifies role and ownership.
 */
export function apiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL || "https://greenbasket-server-rho.vercel.app"
  ).replace(/\/$/, "");
}

export async function clientAccessToken(): Promise<string | null> {
  const result = await authClient.token();
  return result.data?.token ?? null;
}

/**
 * Authenticated browser API call. Throws a readable Error with the API's
 * message (and field, when given) so forms can show a toast.
 */
export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await clientAccessToken();
  if (!token) throw new Error("Please sign in to continue.");

  const response = await fetch(`${apiBase()}/api${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const body = (await response.json().catch(() => null)) as
    | (T & { error?: string; field?: string })
    | null;
  if (!response.ok) {
    const message = body?.error || `Request failed (${response.status}).`;
    throw new Error(body?.field ? `${message}` : message);
  }
  return body as T;
}

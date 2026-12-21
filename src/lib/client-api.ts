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

/**
 * Server-side API access. SERVER_URL is read on the server only; it must
 * match the deployed API origin in production (no trailing slash).
 */
export function serverApiUrl(): string {
  return (
    process.env.SERVER_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "https://greenbasket-server-rho.vercel.app"
  ).replace(/\/$/, "");
}

/**
 * Mint a short-lived Better Auth JWT for API calls from a Server
 * Component / Server Action (proven A9 pattern). Null when signed out
 * or auth is not configured yet. Never call from the browser.
 */
export async function getServerAccessToken(): Promise<string | null> {
  try {
    const { headers } = await import("next/headers");
    const { getAuth } = await import("@/lib/auth");
    const result = await getAuth().api.getToken({ headers: await headers() });
    return result?.token ?? null;
  } catch {
    return null;
  }
}

export type HealthResult =
  | { ok: true; status: string; db: string; uptime?: number }
  | { ok: false; error: string };

/** Cheap liveness probe used by the placeholder home page (Step 1). */
export async function fetchApiHealth(): Promise<HealthResult> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return { ok: false, error: `API responded ${res.status}` };
    const body = (await res.json()) as {
      status?: string;
      db?: string;
      uptime?: number;
    };
    if (body.status !== "ok") return { ok: false, error: "Unexpected health payload" };
    return { ok: true, status: body.status, db: body.db ?? "unknown", uptime: body.uptime };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Network error",
    };
  }
}

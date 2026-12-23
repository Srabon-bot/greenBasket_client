import { serverApiUrl } from "./server-api";

/** Public AI health probe for server components (no key ever reaches the browser). */
export async function fetchAssistantHealth(): Promise<{ configured: boolean; model: string } | null> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/ai/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return null;
    return (await res.json()) as { configured: boolean; model: string };
  } catch {
    return null;
  }
}

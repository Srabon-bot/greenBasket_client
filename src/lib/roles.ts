import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "./auth";

export type SessionUser = {
  id: string;
  name?: string;
  email?: string;
  role?: string;
  storeId?: string | null;
  image?: string | null;
};

export type AppRole = "customer" | "manager" | "admin";

export function normalizeRole(role: string | undefined): AppRole {
  if (role === "admin" || role === "manager") return role;
  return "customer";
}

/** The signed-in user, or null. Reads the session on the server only. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  return (session?.user as SessionUser | undefined) ?? null;
}

/**
 * Guard a server page: signed out goes to login, a wrong role gets the
 * forbidden panel instead of another role's data. The API re-checks too.
 */
export async function requireRole(
  role: AppRole,
  nextPath: string,
): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  if (normalizeRole(user.role) !== role) redirect("/dashboard");
  return user;
}

/** Where each role lands from /dashboard. */
export function dashboardPath(role: string | undefined): string {
  const normalized = normalizeRole(role);
  if (normalized === "admin") return "/dashboard/admin";
  if (normalized === "manager") return "/dashboard/manager";
  return "/dashboard/account";
}

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";
import { dashboardPath } from "@/lib/roles";

/**
 * Entry point: send each signed-in user to their role's dashboard.
 * The role comes from the session; every API call re-checks it server-side.
 */
export default async function DashboardPage() {
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) redirect("/login?next=/dashboard");
  const role = (session.user as { role?: string }).role;
  redirect(dashboardPath(role));
}

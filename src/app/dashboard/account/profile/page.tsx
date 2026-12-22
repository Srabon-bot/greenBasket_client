import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Profile } from "@/lib/dashboard-types";
import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { ApiError } from "@/components/dashboard/DashShell";

export default async function AccountProfilePage() {
  await requireRole("customer", "/dashboard/account/profile");
  const profile = await serverGet<Profile>("/profile");

  return (
    <div className="dash-stack">
      <h2>Your profile</h2>
      {!profile.ok ? (
        <ApiError message={profile.error} retryHref="/dashboard/account/profile" />
      ) : (
        <ProfileForm profile={profile.data} />
      )}
    </div>
  );
}

import type { ReactNode } from "react";
import { requireRole } from "@/lib/roles";
import { DashShell } from "@/components/dashboard/DashShell";

const ITEMS = [
  { href: "/dashboard/account", label: "Overview" },
  { href: "/cart", label: "My cart" },
  { href: "/orders", label: "My orders" },
  { href: "/dashboard/account/lists", label: "My lists" },
  { href: "/assistant", label: "AI assistant" },
  { href: "/dashboard/account/profile", label: "Profile" },
];

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const user = await requireRole("customer", "/dashboard/account");
  return (
    <DashShell
      title="Your account"
      subtitle={`Welcome back, ${user.name || user.email}.`}
      navTitle="Customer"
      items={ITEMS}
    >
      {children}
    </DashShell>
  );
}

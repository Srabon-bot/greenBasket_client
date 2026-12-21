import type { ReactNode } from "react";
import { requireRole } from "@/lib/roles";
import { DashShell } from "@/components/dashboard/DashShell";

const ITEMS = [
  { href: "/dashboard/manager", label: "Overview" },
  { href: "/dashboard/manager/products", label: "My products" },
  { href: "/dashboard/manager/orders", label: "Orders" },
  { href: "/dashboard/manager/store", label: "My store" },
  { href: "/dashboard/manager/profile", label: "Profile" },
];

export default async function ManagerLayout({ children }: { children: ReactNode }) {
  const user = await requireRole("manager", "/dashboard/manager");
  return (
    <DashShell
      title="Store manager"
      subtitle={`Signed in as ${user.name || user.email}. You only see your own store's data.`}
      navTitle="Manager"
      items={ITEMS}
    >
      {children}
    </DashShell>
  );
}

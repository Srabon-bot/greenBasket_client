import type { ReactNode } from "react";
import { requireRole } from "@/lib/roles";
import { DashShell } from "@/components/dashboard/DashShell";

const ITEMS = [
  { href: "/dashboard/admin", label: "Overview" },
  { href: "/dashboard/admin/managers", label: "Store managers" },
  { href: "/dashboard/admin/orders", label: "Orders" },
  { href: "/dashboard/admin/transactions", label: "Transactions" },
  { href: "/dashboard/admin/stores", label: "Stores" },
  { href: "/dashboard/admin/coupons", label: "Coupons" },
  { href: "/dashboard/admin/categories", label: "Categories" },
  { href: "/dashboard/admin/profile", label: "Profile" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireRole("admin", "/dashboard/admin");
  return (
    <DashShell
      title="Admin"
      subtitle={`Signed in as ${user.name || user.email}. Full control over the marketplace.`}
      navTitle="Admin"
      items={ITEMS}
    >
      {children}
    </DashShell>
  );
}

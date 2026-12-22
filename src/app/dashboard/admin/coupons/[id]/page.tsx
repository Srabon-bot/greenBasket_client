import { requireRole } from "@/lib/roles";
import { serverGet } from "@/lib/server-request";
import type { Coupon, Paged } from "@/lib/dashboard-types";
import { CouponForm } from "@/components/dashboard/CouponForm";
import { ApiError } from "@/components/dashboard/DashShell";

type Params = Promise<{ id: string }>;

export default async function EditCouponPage({ params }: { params: Params }) {
  await requireRole("admin", "/dashboard/admin/coupons");
  const { id } = await params;
  // There is no single-coupon admin endpoint; the list is small.
  const coupons = await serverGet<Paged<Coupon>>("/admin/coupons?limit=60");
  if (!coupons.ok) return <ApiError message={coupons.error} retryHref="/dashboard/admin/coupons" />;
  const coupon = coupons.data.items.find((item) => item.id === id);
  if (!coupon) return <ApiError message="Coupon not found." retryHref="/dashboard/admin/coupons" />;

  return (
    <div className="dash-stack">
      <h2>Edit coupon “{coupon.code}”</h2>
      <CouponForm coupon={coupon} />
    </div>
  );
}

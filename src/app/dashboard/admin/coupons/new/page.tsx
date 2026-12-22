import { requireRole } from "@/lib/roles";
import { CouponForm } from "@/components/dashboard/CouponForm";

export default async function NewCouponPage() {
  await requireRole("admin", "/dashboard/admin/coupons/new");
  return (
    <div className="dash-stack">
      <h2>New coupon</h2>
      <CouponForm />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { initiatePayment, placeOrder } from "@/lib/order-api";
import type { CartView } from "@/lib/cart-types";
import type { CommonSlot } from "@/lib/slots-api";
import { commonSlots, fetchSlotAvailability } from "@/lib/slots-api";
import { Collapsible } from "@/components/mobile/Collapsible";

export function CheckoutForm({ cart }: { cart: CartView }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [payment, setPayment] = useState<"cod" | "sslcommerz">("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [slotChoice, setSlotChoice] = useState("");
  const [slotOptions, setSlotOptions] = useState<CommonSlot[]>([]);
  const [slotNotice, setSlotNotice] = useState<string | null>(null);

  // Delivery slot picker: windows every store in the basket can still take.
  useEffect(() => {
    let cancelled = false;
    const storeIds = [...new Set(cart.groups.map((g) => g.storeId))];
    if (storeIds.length === 0) {
      setSlotOptions([]);
      setSlotNotice(null);
      return;
    }
    setSlotNotice("Checking delivery slots…");
    fetchSlotAvailability(storeIds)
      .then((stores) => {
        if (cancelled) return;
        setSlotOptions(commonSlots(stores));
        setSlotNotice(null);
      })
      .catch(() => {
        if (!cancelled) setSlotNotice("Delivery slots could not be loaded.");
      });
    return () => {
      cancelled = true;
    };
  }, [cart]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const delivery = {
      name: String(form.get("name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
    };
    const couponCode = String(form.get("couponCode") ?? "").trim() || undefined;
    const notes = String(form.get("notes") ?? "").trim() || undefined;

    // Inline checks mirror the API rules so mistakes are caught before a round-trip.
    const next: Record<string, string> = {};
    if (delivery.name.length < 3) next.name = "Please enter your full name (at least 3 characters).";
    if (!/^[+0-9][0-9\s-]{5,19}$/.test(delivery.phone)) next.phone = "Enter a valid contact number.";
    if (delivery.address.length < 10) next.address = "Enter a full delivery address (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    try {
      const input: Parameters<typeof placeOrder>[0] = { delivery, couponCode, paymentMethod: payment, notes };
      if (slotChoice) input.deliverySlotStart = slotChoice;
      const result = await placeOrder(input);
      const order = result.orders[0];
      toast.success(result.duplicated ? "This order was already placed" : "Order placed", {
        description: order ? `Order ${order.orderNumber}` : undefined,
      });
      if (payment !== "cod" && order) {
        try {
          const session = await initiatePayment(order.id);
          // Full navigation (not router.push): the gateway is another origin.
          window.location.assign(session.gatewayUrl);
          return;
        } catch (gatewayError) {
          // The order exists and stays payable; offer the order page instead.
          toast.error("Order saved, but the gateway did not open", {
            description: gatewayError instanceof Error ? gatewayError.message : undefined,
          });
          router.push(`/orders/${order.id}`);
          router.refresh();
          return;
        }
      }
      router.push(`/orders?placed=${encodeURIComponent(order?.orderNumber ?? "")}`);
      router.refresh();
    } catch (error) {
      toast.error("Order not placed", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="checkout-form" onSubmit={submit} noValidate>
      <section className="panel" aria-labelledby="checkout-address">
        <h2 id="checkout-address">Delivery address</h2>
        <div className="field">
          <label htmlFor="co-name">Full name</label>
          <input id="co-name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="co-phone">Phone</label>
          <input id="co-phone" name="phone" inputMode="tel" autoComplete="tel" placeholder="+8801…" aria-invalid={Boolean(errors.phone)} />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="co-address">Full address</label>
          <textarea id="co-address" name="address" rows={3} autoComplete="street-address" placeholder="House, road, area, Dhaka…" aria-invalid={Boolean(errors.address)} />
          {errors.address ? <p className="field-error">{errors.address}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="co-notes">Notes (optional)</label>
          <textarea id="co-notes" name="notes" rows={2} maxLength={300} placeholder="Delivery instructions, landmark…" />
        </div>
      </section>

      <section className="panel" aria-labelledby="checkout-slot">
        <h2 id="checkout-slot">Delivery slot</h2>
        <div className="field">
          <label htmlFor="co-slot">Delivery window (optional)</label>
          <select id="co-slot" value={slotChoice} onChange={(event) => setSlotChoice(event.target.value)}>
            <option value="">Automatic — earliest window for every store</option>
            {slotOptions.map((slot) => (
              <option key={slot.start} value={slot.start}>{slot.label}</option>
            ))}
          </select>
        </div>
        {slotNotice ? <p className="muted" style={{ margin: 0 }}>{slotNotice}</p> : null}
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>
          The same window is used for every store in your basket. Full windows are hidden.
        </p>
      </section>

      <section className="panel" aria-labelledby="checkout-payment">
        <h2 id="checkout-payment">Payment</h2>
        <div className="pay-options">
          <label className={`pay-opt ${payment === "cod" ? "on" : ""}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="cod"
              checked={payment === "cod"}
              onChange={() => setPayment("cod")}
            />
            <span>
              <b>Cash on delivery</b>
              <small>Pay the rider when your groceries arrive.</small>
            </span>
          </label>
          <label className={`pay-opt ${payment === "sslcommerz" ? "on" : ""}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="sslcommerz"
              checked={payment === "sslcommerz"}
              onChange={() => setPayment("sslcommerz")}
            />
            <span>
              <b>Online payment</b>
              <small>Card via Stripe secure checkout. You will be redirected to pay.</small>
            </span>
          </label>
        </div>
      </section>

      <aside className="panel checkout-summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <Collapsible label={<>Summary · <b>৳{cart.total}</b></>}>
          <dl className="summary-rows">
            <div><dt>Subtotal</dt><dd>৳{cart.subtotal}</dd></div>
            {cart.discount > 0 ? <div><dt>Discount</dt><dd className="save">−৳{cart.discount}</dd></div> : null}
            <div><dt>Delivery</dt><dd>৳{cart.deliveryFee}</dd></div>
            <div className="summary-total"><dt>Total</dt><dd>৳{cart.total}</dd></div>
          </dl>
          <div className="field">
            <label htmlFor="co-coupon">Coupon code (optional)</label>
            <input id="co-coupon" name="couponCode" defaultValue={cart.couponCode ?? ""} autoComplete="off" />
          </div>
        </Collapsible>
        <button type="submit" className="btn btn-solid checkout-submit" disabled={busy}>
          {busy ? "Placing your order…" : `Place order · ৳${cart.total}`}
        </button>
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>
          {cart.totalQuantity} item{cart.totalQuantity === 1 ? "" : "s"} from {cart.groups.length} store
          {cart.groups.length === 1 ? "" : "s"}. Each store delivers its own part.
        </p>
      </aside>
    </form>
  );
}

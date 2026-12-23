"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import { initiatePayment } from "@/lib/order-api";

type PaymentRow = {
  tranId: string;
  status: string;
  amount: number;
  method: string | null;
  paidAt: string | null;
};

type Props = {
  result: "success" | "fail" | "cancel";
  orderId?: string;
  tranId?: string;
  reason?: string;
};

const COPY = {
  success: {
    kicker: "Payment received",
    title: "Your order is paid.",
    body: "The store has your money and your order is moving. You can track it from your orders page.",
  },
  fail: {
    kicker: "Payment did not complete",
    title: "The payment failed.",
    body: "Nothing was charged. Your order is saved and you can try again or pay cash on delivery at the door.",
  },
  cancel: {
    kicker: "Payment cancelled",
    title: "You left the payment page.",
    body: "Your order is saved but unpaid. Try the payment again whenever you are ready.",
  },
} as const;

/**
 * Verifies the gateway result against the API (the URL is never trusted)
 * and offers a retry when the order is still payable.
 */
export function PaymentResult({ result, orderId, tranId, reason }: Props) {
  const [payment, setPayment] = useState<PaymentRow | null>(null);
  const [state, setState] = useState<"checking" | "done" | "error">("checking");
  const [retrying, setRetrying] = useState(false);
  const copy = COPY[result];

  useEffect(() => {
    let alive = true;
    if (!tranId) {
      setState("done");
      return;
    }
    apiRequest<PaymentRow>(`/payments/${encodeURIComponent(tranId)}`)
      .then((row) => {
        if (!alive) return;
        setPayment(row);
        setState("done");
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
    };
  }, [tranId]);

  const paid = payment?.status === "paid";

  async function retry() {
    if (!orderId) return;
    setRetrying(true);
    try {
      const session = await initiatePayment(orderId);
      window.location.assign(session.gatewayUrl);
    } catch (error) {
      toast.error("Could not reopen the payment page", {
        description: error instanceof Error ? error.message : undefined,
      });
      setRetrying(false);
    }
  }

  return (
    <main className="page wrap">
      <section className={`panel payment-result result-${result}`} role="status" aria-live="polite">
        <p className="sign-kicker">{paid ? COPY.success.kicker : copy.kicker}</p>
        <h1>{paid ? COPY.success.title : copy.title}</h1>
        <p className="muted">{paid ? COPY.success.body : copy.body}</p>

        {state === "checking" ? <p className="muted">Confirming with the payment gateway…</p> : null}
        {state === "error" ? (
          <p className="muted">We could not confirm the payment just now. Your order stays saved either way.</p>
        ) : null}
        {payment ? (
          <dl className="summary-rows" style={{ maxWidth: 420 }}>
            <div><dt>Payment status</dt><dd><span className={`chip pay-${payment.status}`}>{payment.status}</span></dd></div>
            <div><dt>Amount</dt><dd>৳{payment.amount}</dd></div>
            {payment.method ? <div><dt>Method</dt><dd>{payment.method}</dd></div> : null}
            {payment.paidAt ? <div><dt>Paid at</dt><dd>{new Date(payment.paidAt).toLocaleString("en-GB")}</dd></div> : null}
          </dl>
        ) : null}
        {reason ? <p className="muted small">Reason: {reason.replaceAll("_", " ")}</p> : null}

        <div className="form-actions" style={{ marginTop: 16 }}>
          {!paid && orderId ? (
            <button type="button" className="btn btn-solid" onClick={retry} disabled={retrying}>
              {retrying ? "Opening gateway…" : "Try payment again"}
            </button>
          ) : null}
          {orderId ? <Link href={`/orders/${orderId}`} className="btn btn-line">View order</Link> : null}
          <Link href="/shop" className="btn btn-line">Keep shopping</Link>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { PaymentResult } from "@/components/checkout/PaymentResult";

export const metadata: Metadata = { title: "Payment failed" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function CheckoutFailPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : undefined);
  return (
    <PaymentResult
      result="fail"
      orderId={one("orderId")}
      tranId={one("tranId")}
      reason={one("reason")}
    />
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Coupon } from "@/lib/dashboard-types";

function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Admin create/edit for a coupon (percent or flat, with limits and dates). */
export function CouponForm({ coupon }: { coupon?: Coupon }) {
  const router = useRouter();
  const [type, setType] = useState<"percent" | "flat">((coupon?.type as "percent" | "flat") ?? "percent");
  const [busy, setBusy] = useState(false);
  const editing = Boolean(coupon);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const num = (key: string) => (form.get(key) ? Number(form.get(key)) : undefined);
    const iso = (key: string) => (form.get(key) ? new Date(String(form.get(key))).toISOString() : null);

    const payload: Record<string, unknown> = {
      code: text("code").toUpperCase(),
      type,
      minSpend: num("minSpend") ?? 0,
      perUserLimit: num("perUserLimit") ?? 1,
      active: form.get("active") === "on",
      startsAt: iso("startsAt"),
      endsAt: iso("endsAt"),
    };
    if (type === "percent") payload.value = num("value");
    else payload.amount = num("amount");
    if (form.get("cap")) payload.cap = Number(form.get("cap"));
    if (form.get("usageLimit")) payload.usageLimit = Number(form.get("usageLimit"));

    if (!/^[A-Za-z0-9-_]{3,32}$/.test(String(payload.code))) {
      toast.error("Coupon code must be 3-32 letters, numbers, - or _");
      return;
    }
    if (type === "percent" && !payload.value) {
      toast.error("Percent coupons need a percentage value.");
      return;
    }
    if (type === "flat" && !payload.amount) {
      toast.error("Flat coupons need an amount.");
      return;
    }

    setBusy(true);
    try {
      if (editing) {
        await apiRequest(`/admin/coupons/${coupon!.id}`, { method: "PATCH", body: JSON.stringify(payload) });
        toast.success("Coupon updated");
      } else {
        await apiRequest("/admin/coupons", { method: "POST", body: JSON.stringify(payload) });
        toast.success("Coupon created");
      }
      router.push("/dashboard/admin/coupons");
      router.refresh();
    } catch (error) {
      toast.error(editing ? "Could not update coupon" : "Could not create coupon", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!coupon || !window.confirm(`Delete coupon ${coupon.code}?`)) return;
    setBusy(true);
    try {
      await apiRequest(`/admin/coupons/${coupon.id}`, { method: "DELETE" });
      toast.success("Coupon deleted");
      router.push("/dashboard/admin/coupons");
      router.refresh();
    } catch (error) {
      toast.error("Could not delete coupon", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel dash-form" onSubmit={submit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-code">Code</label>
          <input id="c-code" name="code" defaultValue={coupon?.code ?? ""} placeholder="FRESH10" required maxLength={32} />
        </div>
        <div className="field">
          <label htmlFor="c-type">Type</label>
          <select id="c-type" value={type} onChange={(e) => setType(e.target.value as "percent" | "flat")}>
            <option value="percent">Percent off</option>
            <option value="flat">Flat amount off</option>
          </select>
        </div>
        {type === "percent" ? (
          <div className="field">
            <label htmlFor="c-value">Percent (%)</label>
            <input id="c-value" name="value" type="number" min="1" max="100" step="1" defaultValue={coupon?.value ?? ""} />
          </div>
        ) : (
          <div className="field">
            <label htmlFor="c-amount">Amount (৳)</label>
            <input id="c-amount" name="amount" type="number" min="1" step="1" defaultValue={coupon?.amount ?? ""} />
          </div>
        )}
        <div className="field">
          <label htmlFor="c-cap">Max discount cap (৳)</label>
          <input id="c-cap" name="cap" type="number" min="1" step="1" defaultValue={coupon?.cap ?? ""} placeholder="optional" />
        </div>
        <div className="field">
          <label htmlFor="c-min">Minimum spend (৳)</label>
          <input id="c-min" name="minSpend" type="number" min="0" step="1" defaultValue={coupon?.minSpend ?? 0} />
        </div>
        <div className="field">
          <label htmlFor="c-uses">Total usage limit</label>
          <input id="c-uses" name="usageLimit" type="number" min="1" step="1" defaultValue={coupon?.usageLimit ?? ""} placeholder="unlimited" />
        </div>
        <div className="field">
          <label htmlFor="c-peruser">Per-user limit</label>
          <input id="c-peruser" name="perUserLimit" type="number" min="1" step="1" defaultValue={coupon?.perUserLimit ?? 1} />
        </div>
        <div className="field">
          <label htmlFor="c-start">Starts at</label>
          <input id="c-start" name="startsAt" type="datetime-local" defaultValue={toLocalInput(coupon?.startsAt ?? null)} />
        </div>
        <div className="field">
          <label htmlFor="c-end">Ends at</label>
          <input id="c-end" name="endsAt" type="datetime-local" defaultValue={toLocalInput(coupon?.endsAt ?? null)} />
        </div>
      </div>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={coupon?.active ?? true} /> Active
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-solid" disabled={busy}>{busy ? "Saving…" : editing ? "Save coupon" : "Create coupon"}</button>
        {editing ? <button type="button" className="btn btn-line danger" onClick={remove} disabled={busy}>Delete</button> : null}
      </div>
    </form>
  );
}

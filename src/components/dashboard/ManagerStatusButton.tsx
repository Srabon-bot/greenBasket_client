"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";

/** Activate or suspend a manager account; the API enforces admin-only access. */
export function ManagerStatusButton({
  managerId,
  name,
  status,
}: {
  managerId: string;
  name: string;
  status: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const next = status === "active" ? "suspended" : "active";

  async function toggle() {
    if (next === "suspended" && !window.confirm(`Suspend ${name}? They lose API access immediately.`)) return;
    setBusy(true);
    try {
      await apiRequest(`/admin/managers/${managerId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      toast.success(next === "active" ? "Manager activated" : "Manager suspended");
      router.refresh();
    } catch (error) {
      toast.error("Could not change status", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" className={`btn btn-xs ${next === "suspended" ? "btn-line danger" : "btn-solid"}`} onClick={toggle} disabled={busy}>
      {busy ? "Saving…" : next === "active" ? "Activate" : "Suspend"}
    </button>
  );
}

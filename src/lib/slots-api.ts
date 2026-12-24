import { apiBase } from "./client-api";

/** One available delivery window for one store (as returned by the API). */
export type SlotOption = {
  start: string; // ISO
  end: string; // ISO
  date: string; // Dhaka YYYY-MM-DD
  startHour: number;
  endHour: number;
  dayOffset: number;
  remaining: number;
  full: boolean;
};

export type StoreSlots = {
  storeId: string;
  capacity: number;
  slots: SlotOption[];
};

export type CommonSlot = {
  start: string;
  end: string;
  label: string;
};

/** Fetch slot availability for the given store ids (comma separated). */
export async function fetchSlotAvailability(storeIds: string[]): Promise<StoreSlots[]> {
  if (storeIds.length === 0) return [];
  const response = await fetch(
    `${apiBase()}/api/delivery-slots?storeIds=${encodeURIComponent(storeIds.join(","))}`,
  );
  const body = await response.json().catch(() => null) as { stores?: StoreSlots[] } | null;
  if (!response.ok || !body?.stores) {
    throw new Error("Could not load delivery slots.");
  }
  return body.stores;
}

/** Slots every store in the list can still take (same window for all stores). */
export function commonSlots(stores: StoreSlots[]): CommonSlot[] {
  if (stores.length === 0) return [];
  const out: CommonSlot[] = [];
  for (const slot of stores[0].slots) {
    if (slot.full) continue;
    const ok = stores.every((store) =>
      store.slots.some((option) => option.start === slot.start && !option.full),
    );
    if (!ok) continue;
    const pad = (n: number) => String(n).padStart(2, "0");
    out.push({
      start: slot.start,
      end: slot.end,
      label: `${slot.date} ${pad(slot.startHour)}:00–${pad(slot.endHour)}:00`,
    });
  }
  return out;
}

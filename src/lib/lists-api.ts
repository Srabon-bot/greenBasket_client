import { apiRequest } from "./client-api";
import { CART_UPDATED_EVENT } from "./cart-api";
import type { CartView } from "./cart-types";
import type { Product } from "./catalog";

export type BuyAgainItem = {
  product: Product;
  usualQty: number;
  timesBought: number;
  lastBoughtAt: string;
  intervalDays: number | null;
  dueNow: boolean;
};

export type BulkAddResult = CartView & {
  added: number;
  clampedCount: number;
  skipped: { productId: string; reason: string }[];
};

export type SavedListItem = {
  productId: string;
  qty: number;
  product: Product | null;
};

export type SavedList = {
  id: string;
  name: string;
  items: SavedListItem[];
  itemCount: number;
  createdAt: string;
  updatedAt: string;
};

function afterBulk(result: BulkAddResult): BulkAddResult {
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
  return result;
}

export async function addBuyAgainToCart(productIds?: string[]): Promise<BulkAddResult> {
  const result = await apiRequest<BulkAddResult>("/customer/buy-again/add-to-cart", {
    method: "POST",
    body: JSON.stringify(productIds ? { productIds } : {}),
  });
  return afterBulk(result);
}

export async function reorderOrder(orderId: string): Promise<BulkAddResult> {
  const result = await apiRequest<BulkAddResult>(`/orders/${orderId}/reorder`, {
    method: "POST",
    body: JSON.stringify({}),
  });
  return afterBulk(result);
}

export async function fetchLists(): Promise<SavedList[]> {
  const result = await apiRequest<{ items: SavedList[] }>("/lists");
  return result.items;
}

export async function createListFromCart(name: string): Promise<SavedList> {
  return apiRequest<SavedList>("/lists/from-cart", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export async function deleteSavedList(id: string): Promise<void> {
  await apiRequest(`/lists/${id}`, { method: "DELETE" });
}

export async function addListToCart(id: string): Promise<BulkAddResult> {
  const result = await apiRequest<BulkAddResult>(`/lists/${id}/add-to-cart`, {
    method: "POST",
    body: JSON.stringify({}),
  });
  return afterBulk(result);
}

/** Shared toast copy for bulk-add results. */
export function bulkAddMessage(result: BulkAddResult): string {
  const parts = [`${result.added} item${result.added === 1 ? "" : "s"} added to your basket.`];
  if (result.clampedCount > 0) parts.push(`${result.clampedCount} limited to available stock.`);
  if (result.skipped.length > 0) {
    parts.push(
      `Skipped: ${result.skipped.map((s) => s.reason.toLowerCase()).join("; ")}.`,
    );
  }
  return parts.join(" ");
}

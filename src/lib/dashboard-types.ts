/** Shapes returned by the role overview and admin/manager endpoints. */

export type ManagerOverview = {
  hasStore: boolean;
  totalProducts: number;
  availableProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalSales: number;
};

export type AdminOverview = {
  totalCustomers: number;
  totalManagers: number;
  totalStores: number;
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
};

export type CustomerOverview = {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalSpent: number;
  recentOrders: import("./order-types").Order[];
};

export type Profile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string;
  address: string;
  role: string;
  status: string;
  storeId: string | null;
  storeName: string | null;
  storeSlug: string | null;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Paged<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type Transaction = {
  id: string;
  orderId: string | null;
  orderNumber: string | null;
  customerName: string | null;
  customerEmail: string | null;
  tranId: string | null;
  gateway: string;
  amount: number;
  currency: string;
  status: string;
  method: string | null;
  cardType: string | null;
  bankTranId: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Coupon = {
  id: string;
  code: string;
  type: "percent" | "flat" | string;
  value?: number;
  amount?: number;
  cap: number | null;
  minSpend: number;
  usageLimit: number | null;
  perUserLimit: number;
  startsAt: string | null;
  endsAt: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  order: number;
  productCount?: number;
  createdAt?: string;
  updatedAt?: string;
};

/** Legal order statuses and the only legal forward moves (mirrors the API). */
export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Processing",
  ready_for_delivery: "Ready for delivery",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const ORDER_TRANSITIONS: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["ready_for_delivery", "cancelled"],
  ready_for_delivery: ["out_for_delivery"],
  out_for_delivery: ["delivered"],
  delivered: [],
  cancelled: [],
};

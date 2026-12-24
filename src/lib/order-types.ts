/** Order shapes exactly as serialized by the API (money in Taka). */
export type OrderLine = {
  productId: string | null;
  name: string;
  image: string | null;
  unit: string;
  category: string;
  qty: number;
  finalPrice: number;
  lineTotal: number;
};

export type OrderDelivery = {
  name: string;
  phone: string;
  address: string;
  notes?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  userId: string | null;
  customerName: string | null;
  customerEmail: string | null;
  storeId: string | null;
  storeName: string | null;
  storeSlug: string | null;
  delivery: OrderDelivery | null;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode: string | null;
  paymentMethod: "cod" | "sslcommerz" | string;
  paymentStatus: string;
  status: string;
  tranId: string | null;
  paidAt: string | null;
  deliverySlotStart: string | null;
  deliverySlotEnd: string | null;
  slotReleased: boolean;
  createdAt: string;
  updatedAt: string;
};

export type OrderEvent = {
  id: string;
  orderId: string | null;
  from: string | null;
  to: string;
  actorId: string | null;
  actorRole: string;
  at: string;
};

export type OrderDetail = Order & { events: OrderEvent[] };

export type OrderList = {
  items: Order[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type PlaceOrderInput = {
  delivery: OrderDelivery;
  couponCode?: string;
  paymentMethod?: "cod" | "sslcommerz";
  notes?: string;
  deliverySlotStart?: string;
};

export type PlaceOrderResult = {
  orders: Order[];
  grandTotal: number;
  duplicated?: boolean;
};

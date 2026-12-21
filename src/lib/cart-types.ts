/** Cart shapes exactly as serialized by the API (money in Taka). */
export type CartLine = {
  productId: string;
  storeId: string;
  storeName: string;
  name: string;
  image: string | null;
  unit: string;
  category: string;
  qty: number;
  stock: number;
  available: boolean;
  unavailableReason: string | null;
  price: number;
  priceChanged: boolean;
  lineTotal: number;
};

export type CartGroup = {
  storeId: string;
  storeName: string;
  storeSlug: string;
  items: CartLine[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
};

export type CartView = {
  items: CartLine[];
  groups: CartGroup[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  totalQuantity: number;
  couponCode: string | null;
  warnings: string[];
  /** Present when stock clamped a requested quantity. */
  warning?: string;
};

import { serverApiUrl } from "./server-api";

/** Product as serialized by the API (money in Taka, ids as strings). */
export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  categoryName: string;
  unit: string;
  price: number;
  discountPrice: number | null;
  finalPrice: number;
  discountPercent: number;
  stock: number;
  lowStockAt: number;
  status: string;
  image: string | null;
  tags: string[];
  storeId: string | null;
  storeName: string | null;
  storeSlug: string | null;
  ratingAvg: number;
  ratingCount: number;
  soldCount: number;
  createdAt: string;
  updatedAt: string;
};

export type ProductFacets = {
  categories: { slug: string; name: string; count: number }[];
  stores: { id: string; name: string; slug: string; count: number }[];
  priceRange: { min: number; max: number } | null;
};

export type ProductPage = {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  facets: ProductFacets;
};

export type ShopFilters = {
  search?: string;
  category?: string;
  store?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  minRating?: string;
  sort?: string;
  page?: string;
};

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
] as const;

export const PAGE_SIZE = 12;

function toQuery(filters: ShopFilters): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  params.set("limit", String(PAGE_SIZE));
  return params.toString();
}

/**
 * Public catalogue search. Returns the API page, or a readable error so the
 * page can render an error state instead of crashing or going blank.
 */
export async function fetchProducts(
  filters: ShopFilters,
): Promise<{ ok: true; data: ProductPage } | { ok: false; error: string }> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/products?${toQuery(filters)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return { ok: false, error: `The shop API responded ${res.status}.` };
    const data = (await res.json()) as ProductPage;
    if (!Array.isArray(data.items)) return { ok: false, error: "Unexpected response from the shop API." };
    return { ok: true, data };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Network error",
    };
  }
}

/** Featured groceries for the home page; [] when the API is unavailable. */
export async function fetchFeatured(limit = 8): Promise<Product[]> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/products/featured?limit=${limit}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: Product[] };
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

/** Discounted products for the home offers rail; [] when none/unavailable. */
export async function fetchOffers(limit = 4): Promise<Product[]> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/products/offers?limit=${limit}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: Product[] };
    return Array.isArray(data.items) ? data.items.filter((p) => p.discountPercent > 0) : [];
  } catch {
    return [];
  }
}

/** Product detail by slug or id; null when it does not exist (or is inactive). */
export async function fetchProduct(slugOrId: string): Promise<Product | null> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/products/${encodeURIComponent(slugOrId)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return null;
    return (await res.json()) as Product;
  } catch {
    return null;
  }
}

export type Store = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  area?: string;
  address?: string;
  phone?: string;
  logo?: string | null;
  banner?: string | null;
  ratingAvg?: number;
  ratingCount?: number;
  deliveryFee?: number;
  freeDeliveryOver?: number | null;
  productCount?: number;
};

export type Review = {
  id: string;
  productId: string | null;
  rating: number;
  comment: string;
  reviewer: { id: string | null; name: string; image: string | null };
  createdAt: string;
};

/** Public review list for a product; [] when unavailable. */
export async function fetchReviews(productId: string): Promise<Review[]> {
  try {
    const url = `${serverApiUrl()}/api/products/${encodeURIComponent(productId)}/reviews`;
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8_000) });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: Review[] };
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

/** Store detail by slug or id; null when missing. */
export async function fetchStore(slugOrId: string): Promise<Store | null> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/stores/${encodeURIComponent(slugOrId)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return null;
    return (await res.json()) as Store;
  } catch {
    return null;
  }
}

/** Public store directory; [] when the API is unavailable. */
export async function fetchStores(): Promise<Store[]> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/stores`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: Store[] };
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

/** Build a /shop URL from filters, preserving everything but overriding page. */
export function shopHref(filters: ShopFilters, page?: number): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  if (page && page > 1) params.set("page", String(page));
  else params.delete("page");
  const query = params.toString();
  return query ? `/shop?${query}` : "/shop";
}

export function hasActiveFilters(filters: ShopFilters): boolean {
  return Boolean(
    filters.search ||
      filters.category ||
      filters.store ||
      filters.minPrice ||
      filters.maxPrice ||
      filters.inStock ||
      filters.minRating ||
      (filters.sort && filters.sort !== "featured"),
  );
}

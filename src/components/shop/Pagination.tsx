import Link from "next/link";
import { shopHref, type ShopFilters } from "@/lib/catalog";

/** Page numbers around the current page, with first/last anchors. */
function pageWindow(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
  const result: (number | "gap")[] = [];
  for (let index = 0; index < sorted.length; index += 1) {
    if (index > 0 && sorted[index] - sorted[index - 1] > 1) result.push("gap");
    result.push(sorted[index]);
  }
  return result;
}

export function Pagination({
  filters,
  page,
  totalPages,
}: {
  filters: ShopFilters;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;
  const items = pageWindow(page, totalPages);

  return (
    <nav className="pagination" aria-label="Shop pages">
      {page > 1 ? (
        <Link className="page-btn" href={shopHref(filters, page - 1)} rel="prev">← Prev</Link>
      ) : (
        <span className="page-btn disabled" aria-disabled="true">← Prev</span>
      )}
      {items.map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="page-gap" aria-hidden="true">…</span>
        ) : (
          <Link
            key={item}
            className={`page-btn ${item === page ? "on" : ""}`}
            href={shopHref(filters, item)}
            aria-current={item === page ? "page" : undefined}
          >
            {item}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link className="page-btn" href={shopHref(filters, page + 1)} rel="next">Next →</Link>
      ) : (
        <span className="page-btn disabled" aria-disabled="true">Next →</span>
      )}
    </nav>
  );
}

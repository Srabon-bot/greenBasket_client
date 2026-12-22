import Link from "next/link";
import {
  SORT_OPTIONS,
  hasActiveFilters,
  type ProductFacets,
  type ShopFilters,
} from "@/lib/catalog";
import { FilterDetails } from "@/components/shop/FilterDetails";

/**
 * Plain GET form: every filter becomes a URL param, so results are
 * shareable, back/forward works, and the page stays a server component.
 */
export function FilterBar({
  filters,
  facets,
}: {
  filters: ShopFilters;
  facets: ProductFacets;
}) {
  const active = hasActiveFilters(filters);

  return (
    <form className="shop-filters" method="get" action="/shop" role="search">
      <div className="filter-search">
        <label className="sr-only" htmlFor="shop-search">Search groceries</label>
        <input
          id="shop-search"
          name="search"
          type="search"
          defaultValue={filters.search ?? ""}
          placeholder="Search rice, milk, dal, mango…"
        />
        <button type="submit" className="btn btn-solid">Search</button>
      </div>

      <FilterDetails active={active}>
      <div className="filter-grid">
        <div className="field">
          <label htmlFor="f-category">Category</label>
          <select id="f-category" name="category" defaultValue={filters.category ?? ""}>
            <option value="">All categories</option>
            {facets.categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name} ({category.count})
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="f-store">Store</label>
          <select id="f-store" name="store" defaultValue={filters.store ?? ""}>
            <option value="">All stores</option>
            {facets.stores.map((store) => (
              <option key={store.id} value={store.slug}>
                {store.name} ({store.count})
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="f-min">Min price (৳)</label>
          <input
            id="f-min"
            name="minPrice"
            type="number"
            min="0"
            inputMode="numeric"
            defaultValue={filters.minPrice ?? ""}
            placeholder={facets.priceRange ? String(facets.priceRange.min) : "0"}
          />
        </div>

        <div className="field">
          <label htmlFor="f-max">Max price (৳)</label>
          <input
            id="f-max"
            name="maxPrice"
            type="number"
            min="0"
            inputMode="numeric"
            defaultValue={filters.maxPrice ?? ""}
            placeholder={facets.priceRange ? String(facets.priceRange.max) : "Any"}
          />
        </div>

        <div className="field">
          <label htmlFor="f-rating">Rating</label>
          <select id="f-rating" name="minRating" defaultValue={filters.minRating ?? ""}>
            <option value="">Any rating</option>
            <option value="3">3★ &amp; up</option>
            <option value="4">4★ &amp; up</option>
            <option value="4.5">4.5★ &amp; up</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="f-sort">Sort by</label>
          <select id="f-sort" name="sort" defaultValue={filters.sort ?? "featured"}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <label className="check filter-stock">
          <input
            type="checkbox"
            name="inStock"
            value="true"
            defaultChecked={filters.inStock === "true" || filters.inStock === "1"}
          />
          In stock only
        </label>

        <div className="filter-actions">
          <button type="submit" className="btn btn-line">Apply filters</button>
          {active ? (
            <Link href="/shop" className="auth-link">Clear all</Link>
          ) : null}
        </div>
      </div>
      </FilterDetails>
    </form>
  );
}

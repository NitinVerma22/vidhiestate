"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import {
  filterProperties,
  parseFiltersFromSearchParams,
  type Filters,
  type Property,
} from "@/lib/properties";
import { categories, propertyTypes } from "@/lib/site";
import { useHydrated } from "@/hooks/use-hydrated";
import { PageIntro, PropertyCard, SelectField } from "./common";

export function PropertiesClient({ properties }: { properties: Property[] }) {
  const ready = useHydrated();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = parseFiltersFromSearchParams(searchParams);
  const items = filterProperties(properties, filters);

  const replaceParams = (nextParams: URLSearchParams) => {
    const qs = nextParams.toString();
    const target = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", target);
  };

  const update = (changes: Partial<Filters>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === undefined || value === "") {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    }
    replaceParams(next);
  };

  const resetAll = () => {
    replaceParams(new URLSearchParams());
  };

  return (
    <>
      <PageIntro
        eyebrow="OUR PROPERTY COLLECTION"
        title="Explore Our Properties"
        description="Thoughtfully selected spaces. Possibilities worth exploring. Find the one that feels right for you."
      />
      <section className="container listing-section">
        <div className="listing-filters">
          <div className="filter-heading">
            <SlidersHorizontal size={18} />
            Refine your search
          </div>
          <label className="listing-search">
            <Search size={18} />
            <input
              aria-label="Search by location or property name"
              value={filters.q ?? ""}
              placeholder="Search by location or property name"
              onChange={(e) => update({ q: e.target.value })}
            />
          </label>
          <div className="filter-grid">
            <SelectField
              label="Category"
              value={filters.category ?? ""}
              options={categories}
              onChange={(v) => update({ category: v })}
            />
            <SelectField
              label="Property Type"
              value={filters.type ?? ""}
              options={propertyTypes}
              onChange={(v) => update({ type: v })}
            />
            <label>
              Minimum price (₹)
              <input
                disabled={!ready}
                aria-label="Minimum price"
                type="number"
                min="0"
                value={filters.min ?? ""}
                onChange={(e) =>
                  update(e.target.value ? { min: Number(e.target.value) } : { min: undefined })
                }
              />
            </label>
            <label>
              Maximum price (₹)
              <input
                disabled={!ready}
                aria-label="Maximum price"
                type="number"
                min="0"
                value={filters.max ?? ""}
                onChange={(e) =>
                  update(e.target.value ? { max: Number(e.target.value) } : { max: undefined })
                }
              />
            </label>
            <SelectField
              label="Bedrooms"
              value={filters.beds ? String(filters.beds) : ""}
              options={["1", "2", "3", "4", "5"]}
              onChange={(v) => update(v ? { beds: Number(v) } : { beds: undefined })}
            />
          </div>
          <button type="button" className="reset-filters" onClick={resetAll}>
            <RotateCcw size={14} />
            Reset filters
          </button>
        </div>
        <div className="results-bar">
          <p>
            <strong>{items.length}</strong> {items.length === 1 ? "property" : "properties"} to
            discover <span>· Sample collection</span>
          </p>
          <SelectField
            label="Sort by"
            value={filters.sort ?? ""}
            options={["latest", "low", "high"]}
            onChange={(v) => update({ sort: v })}
          />
        </div>
        {items.length ? (
          <div className="property-grid">
            {items.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <Search size={35} />
            <h2>A little more room to explore.</h2>
            <p>
              No properties match these preferences. Try a different budget or clear your filters.
            </p>
            <button type="button" className="button" onClick={resetAll}>
              Clear all filters
            </button>
          </div>
        )}
        <p className="sample-note">
          All properties, prices and photographs are illustrative sample data. Contact us for actual
          availability.
        </p>
      </section>
    </>
  );
}

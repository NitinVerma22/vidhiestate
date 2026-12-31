"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { filterProperties, type Filters, type Property } from "@/lib/properties";
import { categories, blocks } from "@/lib/site";
import { PropertyCard } from "./common";
import { SelectField } from "./select-field";

function parseNumericParam(value: string | null): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function PropertiesExplorer({ properties }: { properties: Property[] }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const searchParams = useSearchParams();
  const router = useRouter();

  const filters: Filters = {
    ...(searchParams.get("q") ? { q: searchParams.get("q") ?? undefined } : {}),
    ...(searchParams.get("category")
      ? { category: searchParams.get("category") ?? undefined }
      : {}),
    ...(searchParams.get("type") ? { type: searchParams.get("type") ?? undefined } : {}),
    ...(parseNumericParam(searchParams.get("min")) !== undefined
      ? { min: parseNumericParam(searchParams.get("min")) }
      : {}),
    ...(parseNumericParam(searchParams.get("max")) !== undefined
      ? { max: parseNumericParam(searchParams.get("max")) }
      : {}),
    ...(parseNumericParam(searchParams.get("beds")) !== undefined
      ? { beds: parseNumericParam(searchParams.get("beds")) }
      : {}),
    ...(searchParams.get("sort") ? { sort: searchParams.get("sort") ?? undefined } : {}),
  };

  const items = filterProperties(properties, filters);

  function update(changes: Partial<Filters>) {
    const next: Filters = { ...filters, ...changes };
    const params = new URLSearchParams();
    if (next.q) params.set("q", next.q);
    if (next.category) params.set("category", next.category);
    if (next.type) params.set("type", next.type);
    if (next.min !== undefined) params.set("min", String(next.min));
    if (next.max !== undefined) params.set("max", String(next.max));
    if (next.beds !== undefined) params.set("beds", String(next.beds));
    if (next.sort) params.set("sort", next.sort);
    const query = params.toString();
    router.replace(query ? `/properties?${query}` : "/properties", { scroll: false });
  }

  function resetAll() {
    router.replace("/properties", { scroll: false });
  }

  return (
    <section className="container listing-section">
      <div className="listing-filters">
        <div className="filter-heading">
          <SlidersHorizontal size={18} />
          Refine your search
        </div>
        <label className="listing-search">
          <Search size={18} />
          <input
            aria-label="Search by plot size or name"
            value={filters.q ?? ""}
            placeholder="Search by plot size, e.g. 112.5 sq m"
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <div className="filter-grid">
          <SelectField
            label="Plot Type"
            value={filters.category ?? ""}
            options={categories}
            onChange={(v) => update({ category: v })}
          />
          <SelectField
            label="Block"
            value={filters.type ?? ""}
            options={blocks}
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
        </div>
        <button className="reset-filters" onClick={resetAll}>
          <RotateCcw size={14} />
          Reset filters
        </button>
      </div>
      <div className="results-bar">
        <p>
          <strong>{items.length}</strong> {items.length === 1 ? "plot size" : "plot sizes"} to
          discover <span>· Vidhi World</span>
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
          <p>No plots match these preferences. Try a different budget or clear your filters.</p>
          <button className="button" onClick={resetAll}>
            Clear all filters
          </button>
        </div>
      )}
      <p className="sample-note">
        Rates shown are indicative and photographs are illustrative. Contact us for current
        availability and the final rate.
      </p>
    </section>
  );
}

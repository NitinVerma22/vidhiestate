import { z } from "zod";
import { sampleProperties } from "@/data/properties";
import type { Property } from "./property-schema";

export { propertySchema, type Property } from "./property-schema";

export const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  type: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  beds: z.number().optional(),
  sort: z.string().optional(),
});

export type Filters = z.infer<typeof searchSchema>;

export function getAllProperties(): Property[] {
  return sampleProperties;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return sampleProperties.find((p) => p.slug === slug);
}

function parseOptionalNumber(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function parseFiltersFromSearchParams(params: URLSearchParams): Filters {
  const q = params.get("q") || undefined;
  const category = params.get("category") || undefined;
  const type = params.get("type") || undefined;
  const min = parseOptionalNumber(params.get("min"));
  const max = parseOptionalNumber(params.get("max"));
  const beds = parseOptionalNumber(params.get("beds"));
  const sort = params.get("sort") || undefined;

  return {
    ...(q !== undefined ? { q } : {}),
    ...(category !== undefined ? { category } : {}),
    ...(type !== undefined ? { type } : {}),
    ...(min !== undefined ? { min } : {}),
    ...(max !== undefined ? { max } : {}),
    ...(beds !== undefined ? { beds } : {}),
    ...(sort !== undefined ? { sort } : {}),
  };
}

export function filterProperties(properties: Property[], f: Filters): Property[] {
  const q = (f.q ?? "").trim().toLowerCase();
  return properties
    .filter(
      (p) =>
        (!q || `${p.title} ${p.location}`.toLowerCase().includes(q)) &&
        (!f.category || p.category === f.category) &&
        (!f.type || p.property_type === f.type) &&
        (f.min === undefined || p.price >= Math.max(0, f.min)) &&
        (f.max === undefined || p.price <= Math.max(0, f.max)) &&
        (!f.beds || (p.bedrooms !== null && p.bedrooms >= f.beds)),
    )
    .toSorted((a, b) =>
      f.sort === "low"
        ? a.price - b.price
        : f.sort === "high"
          ? b.price - a.price
          : b.listed_at.localeCompare(a.listed_at) || a.slug.localeCompare(b.slug),
    );
}

export function price(value: number) {
  return value >= 10000000
    ? `₹${Number((value / 10000000).toFixed(2))} Cr`
    : `₹${Number((value / 100000).toFixed(2))} Lakh`;
}

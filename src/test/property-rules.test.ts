import { describe, expect, it } from "vitest";
import {
  filterProperties,
  getAllProperties,
  getPropertyBySlug,
  price,
  propertySchema,
} from "@/lib/properties";
import { enquirySchema } from "@/lib/enquiries";
import { plotSchedule, sqft, sqm } from "@/lib/project";

const base = {
  id: "sample",
  slug: "villa",
  title: "Palm Villa",
  location: "Sultanpur Road, Lucknow",
  category: "Residential",
  property_type: "Villa",
  price: 18500000,
  area: 2850,
  bedrooms: 4,
  bathrooms: 4,
  parking: true,
  image: "/sample.jpg",
  gallery: [],
  description: "Sample",
  amenities: [],
  featured: true,
  is_new: true,
  is_sample: true,
  listed_at: "2026-12-28",
};
const a = propertySchema.parse(base);
const b = propertySchema.parse({
  ...base,
  id: "plot",
  slug: "plot",
  title: "Greenfield Plot",
  category: "Plots & Land",
  property_type: "Plot",
  price: 4800000,
  bedrooms: null,
  bathrooms: null,
  listed_at: "2026-12-20",
});
const input = {
  name: "Test Buyer",
  phone: "9876543210",
  email: "buyer@example.com",
  message: "I would like to explore the sample properties.",
};

describe("Property discovery", () => {
  it("searches property names without case sensitivity", () =>
    expect(filterProperties([a, b], { q: "PALM" })).toEqual([a]));
  it("searches locations", () =>
    expect(filterProperties([a, b], { q: "Sultanpur Road" })).toHaveLength(2));
  it("filters categories", () =>
    expect(filterProperties([a, b], { category: "Plots & Land" })).toEqual([b]));
  it("filters property types", () =>
    expect(filterProperties([a, b], { type: "Villa" })).toEqual([a]));
  it("applies minimum and maximum numeric prices", () =>
    expect(filterProperties([a, b], { min: 4800000, max: 4800000 })).toEqual([b]));
  it("excludes plots from bedroom searches", () =>
    expect(filterProperties([a, b], { beds: 3 })).toEqual([a]));
  it("combines filters", () =>
    expect(filterProperties([a, b], { category: "Residential", type: "Plot" })).toEqual([]));
  it("sorts low to high", () =>
    expect(filterProperties([a, b], { sort: "low" }).map((p) => p.slug)).toEqual([
      "plot",
      "villa",
    ]));
  it("sorts high to low", () =>
    expect(filterProperties([b, a], { sort: "high" }).map((p) => p.slug)).toEqual([
      "villa",
      "plot",
    ]));
  it("sorts latest first", () =>
    expect(filterProperties([b, a], { sort: "latest" }).map((p) => p.slug)).toEqual([
      "villa",
      "plot",
    ]));
  it("formats INR prices", () => {
    expect(price(18500000)).toBe("₹1.85 Cr");
    expect(price(4800000)).toBe("₹48 Lakh");
  });
});

describe("Static Vidhi World dataset", () => {
  it("loads all 13 Vidhi World plots and resolves slugs", () => {
    const all = getAllProperties();
    expect(all).toHaveLength(13);
    expect(all.filter((p) => p.featured)).toHaveLength(3);
    expect(getPropertyBySlug("plot-112-sqm-block-a")?.property_type).toBe("Block A");
    expect(getPropertyBySlug("commercial-plot-cp-1")?.category).toBe("Commercial Plots");
    expect(getPropertyBySlug("missing-plot")).toBeUndefined();
  });
});

describe("Enquiry validation", () => {
  it("accepts complete enquiries", () => expect(enquirySchema.safeParse(input).success).toBe(true));
  it("requires a full name", () =>
    expect(enquirySchema.safeParse({ ...input, name: "" }).success).toBe(false));
  it("rejects invalid phone numbers", () =>
    expect(enquirySchema.safeParse({ ...input, phone: "123" }).success).toBe(false));
  it("rejects invalid email", () =>
    expect(enquirySchema.safeParse({ ...input, email: "bad" }).success).toBe(false));
  it("requires a meaningful message", () =>
    expect(enquirySchema.safeParse({ ...input, message: "Hi" }).success).toBe(false));
  it("limits oversized input", () =>
    expect(enquirySchema.safeParse({ ...input, message: "x".repeat(2001) }).success).toBe(false));
});

const count = (block: string) =>
  (plotSchedule.find((b) => b.block === block)?.rows ?? []).reduce((n, r) => n + r.count, 0);

describe("Vidhi World plot schedule", () => {
  it("lists 62 plots in Block A and 36 in Block B", () => {
    expect(count("Block A")).toBe(62);
    expect(count("Block B")).toBe(36);
  });
  it("lists the two commercial plots", () => expect(count("Commercial")).toBe(2));
  it("converts between square metres and square feet", () => {
    expect(sqft(112.5)).toBe(1211);
    expect(sqm(1211)).toBe(112.5);
  });
  it("prices a 112.5 sq m plot at the indicative ₹2,000 per sq. ft.", () =>
    expect(price(sqft(112.5) * 2000)).toBe("₹24.22 Lakh"));
});

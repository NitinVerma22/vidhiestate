import { describe, expect, it } from "vitest";
import {
  filterProperties,
  getAllProperties,
  getPropertyBySlug,
  parseFiltersFromSearchParams,
  propertySchema,
  price,
} from "@/lib/properties";
import { enquirySchema } from "@/lib/enquiries";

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
  it("loads all 8 sample listings and resolves slugs", () => {
    const all = getAllProperties();
    expect(all).toHaveLength(8);
    expect(getPropertyBySlug("the-palm-residence")?.title).toBe("The Palm Residence");
    expect(getPropertyBySlug("missing-slug")).toBeUndefined();
  });

  it("parses URL search params safely", () => {
    const parsed = parseFiltersFromSearchParams(
      new URLSearchParams("q=palm&category=Residential&min=5000000&max=20000000&beds=3&sort=low"),
    );
    expect(parsed).toEqual({
      q: "palm",
      category: "Residential",
      min: 5000000,
      max: 20000000,
      beds: 3,
      sort: "low",
    });
  });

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

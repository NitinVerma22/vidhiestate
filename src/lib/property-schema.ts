import { z } from "zod";

export const propertySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  location: z.string(),
  category: z.string(),
  property_type: z.string(),
  price: z.number(),
  area: z.number(),
  bedrooms: z.number().nullable(),
  bathrooms: z.number().nullable(),
  parking: z.boolean(),
  image: z.string(),
  gallery: z.array(z.string()),
  description: z.string(),
  amenities: z.array(z.string()),
  featured: z.boolean(),
  is_new: z.boolean(),
  is_sample: z.boolean(),
  listed_at: z.string(),
});

export type Property = z.infer<typeof propertySchema>;

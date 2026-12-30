import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{10,20}$/, "Please enter a valid phone number.")
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter at least 10 digits."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  interest: z.string().trim().max(150).default(""),
  budget: z.string().trim().max(100).default(""),
  message: z.string().trim().min(10, "Please enter a message of at least 10 characters.").max(2000),
  property_slug: z.string().max(150).optional(),
  trap: z.string().max(200).default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.infer<typeof enquirySchema>;

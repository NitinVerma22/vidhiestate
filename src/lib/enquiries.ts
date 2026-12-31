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

export type EnquiryInput = z.infer<typeof enquirySchema>;

export async function submitFrontendEnquiry(data: EnquiryInput): Promise<{
  ok: boolean;
  message: string;
}> {
  if (data.trap) {
    return { ok: true, message: "Thank you. Your enquiry has been received." };
  }

  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT?.trim();
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email,
          interest: data.interest,
          budget: data.budget,
          message: data.message,
          property_slug: data.property_slug ?? null,
          submitted_at: new Date().toISOString(),
        }),
      });
      if (!response.ok) {
        return { ok: false, message: "Your enquiry could not be saved. Please try again." };
      }
    } catch {
      return { ok: false, message: "Your enquiry could not be saved. Please try again." };
    }
  }

  return { ok: true, message: "Thank you. Your enquiry has been received." };
}

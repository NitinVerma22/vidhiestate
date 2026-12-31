"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./enquiry-form";

export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const interest = searchParams.get("interest") ?? "";
  return <EnquiryForm key={interest || "general"} interest={interest} />;
}

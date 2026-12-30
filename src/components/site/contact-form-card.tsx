"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./enquiry-form";

export function ContactFormCard() {
  const searchParams = useSearchParams();
  const interest = searchParams.get("interest") ?? "";

  return (
    <div className="contact-form-card">
      <h2>Let’s talk about your goals.</h2>
      <p>Leave your details and a little about what you have in mind.</p>
      <EnquiryForm key={interest || "general"} interest={interest} />
    </div>
  );
}

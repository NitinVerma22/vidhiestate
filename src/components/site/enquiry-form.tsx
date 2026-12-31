"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { enquirySchema, submitFrontendEnquiry } from "@/lib/enquiries";
import { business, categories } from "@/lib/site";
import { SelectField } from "./select-field";

export function EnquiryForm({
  propertySlug,
  interest: initialInterest = "",
  compact = false,
}: {
  propertySlug?: string;
  interest?: string;
  compact?: boolean;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [interest, setInterest] = useState(initialInterest);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  return (
    <div className={`enquiry-form ${compact ? "compact" : ""}`}>
      {successMessage ? (
        <div role="status" className="form-success">
          <CheckCircle2 size={35} />
          <h3>Let’s begin your next chapter.</h3>
          <p>{successMessage}</p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setSuccessMessage("");
              setError("");
            }}
          >
            Send another enquiry <ArrowUpRight size={16} />
          </button>
        </div>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            const form = new FormData(e.currentTarget);
            const parsed = enquirySchema.safeParse({
              name: form.get("name"),
              phone: form.get("phone"),
              email: form.get("email"),
              message: form.get("message"),
              budget: form.get("budget") ?? "",
              interest,
              trap: form.get("trap") ?? "",
              ...(propertySlug ? { property_slug: propertySlug } : {}),
            });
            if (!parsed.success) {
              setError(parsed.error.issues[0]?.message ?? "Please check your details.");
              return;
            }
            setIsPending(true);
            try {
              const result = await submitFrontendEnquiry(parsed.data);
              if (result.ok) {
                setSuccessMessage(result.message);
              } else {
                setError(result.message);
              }
            } catch {
              setError("Your enquiry could not be saved. Please try again.");
            } finally {
              setIsPending(false);
            }
          }}
        >
          <div className="form-grid">
            <label>
              Full Name
              <input
                name="name"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="Your full name"
              />
            </label>
            <label>
              Phone Number
              <input
                name="phone"
                required
                type="tel"
                maxLength={20}
                autoComplete="tel"
                placeholder="Your phone number"
              />
            </label>
            <label className="full">
              Email Address
              <input
                name="email"
                required
                type="email"
                maxLength={255}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            {!compact && (
              <>
                <SelectField
                  label="Interested In"
                  value={interest}
                  options={[
                    ...new Set([...categories, ...(initialInterest ? [initialInterest] : [])]),
                  ]}
                  onChange={setInterest}
                />
                <label>
                  Budget
                  <input name="budget" maxLength={100} placeholder="Your approximate budget" />
                </label>
              </>
            )}
            <label className="full">
              Message
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={compact ? 3 : 5}
                placeholder="Tell us the plot size you are looking for…"
              />
            </label>
            <label className="trap" aria-hidden="true">
              Leave this empty
              <input name="trap" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button" type="submit" disabled={!ready || isPending}>
            {isPending ? "Sending your enquiry…" : "Submit Enquiry"}
            <ArrowUpRight size={17} />
          </button>
          <p className="form-note">Your details are used to respond to your enquiry.</p>
        </form>
      )}
      {business.whatsapp ? (
        <a
          className="whatsapp-link"
          href={`https://wa.me/${business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`I am interested in ${propertySlug ?? "plots in Vidhi World"}.`)}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          Enquire on WhatsApp
        </a>
      ) : (
        <p className="whatsapp-placeholder">
          <MessageCircle size={17} />
          WhatsApp number to be provided
        </p>
      )}
    </div>
  );
}

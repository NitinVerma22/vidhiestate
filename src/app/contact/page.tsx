import { Suspense } from "react";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { buildMetadata, business } from "@/lib/site";
import { PageIntro } from "@/components/site/common";
import { ContactFormCard } from "@/components/site/contact-form-card";
import { EnquiryForm } from "@/components/site/enquiry-form";

export const metadata = buildMetadata(
  "Let’s Talk",
  "Start your property journey with Vidhi Real Estate. Tell us about your goals and enquire about properties in Lucknow.",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="LET’S START A CONVERSATION"
        title="Your Next Chapter Starts Here."
        description="A new home. A new opportunity. A fresh perspective. Tell us what you’re looking for, and let’s explore it together."
      />
      <section className="container contact-section">
        <div className="contact-copy">
          <p className="eyebrow">WE’RE HERE TO HELP</p>
          <h2>
            Great possibilities.
            <br />
            One conversation away.
          </h2>
          <p>
            Share your property goals with us. We’ll help you consider your options and take the
            next step with confidence.
          </p>
          <div className="contact-detail">
            <Phone size={22} />
            <div>
              <h3>Call Us</h3>
              {business.phone ? (
                <a href={`tel:${business.phone}`}>{business.phone}</a>
              ) : (
                <p>Phone number to be provided</p>
              )}
            </div>
          </div>
          <div className="contact-detail">
            <Mail size={22} />
            <div>
              <h3>Write to Us</h3>
              {business.email ? (
                <a href={`mailto:${business.email}`}>{business.email}</a>
              ) : (
                <p>Email address to be provided</p>
              )}
            </div>
          </div>
          <div className="contact-detail">
            <MapPin size={23} />
            <div>
              <h3>Visit Us</h3>
              <p>{business.address || "Office address to be provided"}</p>
              <small>Property focus: Sultanpur Road, Lucknow</small>
            </div>
          </div>
          <div className="contact-note">
            A thoughtful conversation is the first step.
            <ArrowUpRight size={23} />
          </div>
        </div>
        <Suspense
          fallback={
            <div className="contact-form-card">
              <h2>Let’s talk about your goals.</h2>
              <p>Leave your details and a little about what you have in mind.</p>
              <EnquiryForm />
            </div>
          }
        >
          <ContactFormCard />
        </Suspense>
      </section>
      <div className="container contact-map">
        <div className="map-placeholder">
          <MapPin size={32} />
          <h3>Our office location</h3>
          <p>Office address and map to be provided.</p>
          <span>
            Sultanpur Road, Lucknow is our property focus, not a confirmed office location.
          </span>
        </div>
      </div>
    </>
  );
}

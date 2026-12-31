import { Suspense } from "react";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { buildMetadata, business } from "@/lib/site";
import { project } from "@/lib/project";
import { PageIntro } from "@/components/site/common";
import { ContactEnquiryForm } from "@/components/site/contact-enquiry-form";

export const metadata = buildMetadata(
  "Let’s Talk",
  "Enquire about plots in Vidhi World near Sultanpur Road, Lucknow, or book a site visit with Vidhi Real Estate.",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="LET’S START A CONVERSATION"
        title="Your Next Chapter Starts Here."
        description="Looking for a plot or planning a site visit? Tell us what you have in mind, and let’s explore it together."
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
            Tell us the plot size and budget you have in mind. We’ll help you compare your options
            and plan a site visit.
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
              <small>
                Project site: {project.name}, {project.location}
              </small>
            </div>
          </div>
          <div className="contact-note">
            A thoughtful conversation is the first step.
            <ArrowUpRight size={23} />
          </div>
        </div>
        <div className="contact-form-card">
          <h2>Let’s talk about your goals.</h2>
          <p>Leave your details and a little about what you have in mind.</p>
          <Suspense fallback={null}>
            <ContactEnquiryForm />
          </Suspense>
        </div>
      </section>
      <div className="container contact-map">
        <div className="map-placeholder">
          <MapPin size={32} />
          <h3>Visit the project site</h3>
          <p>
            {project.name}, {project.location}
          </p>
          <a className="text-link" href={project.mapUrl} target="_blank" rel="noreferrer">
            Open in Google Maps <ArrowUpRight size={15} />
          </a>
          <span>Office address to be provided.</span>
        </div>
      </div>
    </>
  );
}

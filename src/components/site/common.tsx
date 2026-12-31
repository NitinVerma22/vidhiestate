import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  MoveUpRight,
  LandPlot,
  Maximize,
  ShieldCheck,
  Handshake,
  HeartHandshake,
  FileCheck2,
} from "lucide-react";
import type { Property } from "@/lib/properties";
import { price } from "@/lib/properties";
import { sqm } from "@/lib/project";
import { listingPhoto } from "@/lib/site";

export { SelectField } from "./select-field";
export { PageIntro } from "./page-intro";
export { PageError } from "./page-error";

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark">
        V<span>∕</span>
      </span>
      <span>
        <strong>VIDHI</strong>
        <small>REAL ESTATE</small>
      </span>
    </span>
  );
}

export function PropertyCard({ property: p }: { property: Property }) {
  return (
    <article className="property-card">
      <Link href={`/properties/${p.slug}`} className="property-image">
        <img
          src={listingPhoto(p.image)}
          alt={`${p.title} — illustrative Indian surroundings`}
          loading="lazy"
        />
        <div className="card-badges">
          <span>{p.featured ? "FEATURED" : p.is_new ? "NEW" : p.property_type.toUpperCase()}</span>
          {p.is_sample && <span>SAMPLE</span>}
        </div>
        <span className="image-arrow">
          <ArrowUpRight size={20} />
        </span>
      </Link>
      <div className="property-body">
        <div className="property-type">
          {p.property_type}
          <span>{price(p.price)}</span>
        </div>
        <Link href={`/properties/${p.slug}`}>
          <h3>{p.title}</h3>
        </Link>
        <p className="location">
          <MapPin size={13} />
          {p.location}
        </p>
        <div className="property-specs">
          <span>
            <Maximize size={14} />
            {p.area.toLocaleString("en-IN")} sq. ft.
          </span>
          <span>
            <LandPlot size={15} />
            {sqm(p.area).toLocaleString("en-IN")} sq m
          </span>
        </div>
      </div>
    </article>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export const trustPoints = [
  {
    icon: ShieldCheck,
    title: "A Planned Layout",
    text: "Every plot, road and green area is marked on the site plan.",
  },
  {
    icon: Handshake,
    title: "Transparent Transactions",
    text: "Clear conversations. Informed decisions. No unnecessary surprises.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Consultation",
    text: "Your aspirations at the centre of every recommendation.",
  },
  {
    icon: FileCheck2,
    title: "End-to-End Assistance",
    text: "Guidance from your first enquiry to your next chapter.",
  },
];

export function JourneyCTA() {
  return (
    <section className="journey">
      <div className="container">
        <div>
          <p className="eyebrow">A NEW CHAPTER AWAITS</p>
          <h2>
            Your Own Plot
            <br />
            Starts With a Visit.
          </h2>
          <p>See the layout, walk the roads and choose your plot. Let’s plan your site visit.</p>
        </div>
        <Link className="button button-light" href="/contact">
          Book a Site Visit <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function TextLink({
  to,
  label,
}: {
  to: "/" | "/properties" | "/about" | "/contact" | "/services" | "/site-plan";
  label: string;
}) {
  return (
    <Link className="text-link" href={to}>
      {label}
      <ArrowRight size={17} />
    </Link>
  );
}

export function Loading() {
  return (
    <div className="container loading" role="status">
      Finding your next possibility…
    </div>
  );
}

export function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">A DIFFERENT DIRECTION</p>
      <h1>404</h1>
      <h2>This address doesn’t exist.</h2>
      <p>Let’s find a place that does.</p>
      <Link href="/properties" className="button">
        Explore Plots <MoveUpRight size={18} />
      </Link>
    </section>
  );
}

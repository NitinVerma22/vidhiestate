import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  BedDouble,
  Bath,
  MoveUpRight,
  Maximize,
} from "lucide-react";
import type { Property } from "@/lib/properties";
import { price } from "@/lib/properties";

export { SelectField } from "./select-field";
export { PageIntro } from "./page-intro";
export { PageError } from "./page-error";
export { trustPoints } from "@/lib/trust-points";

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
          src={p.image}
          alt={`${p.title} — illustrative architectural photograph`}
          loading="lazy"
        />
        <div className="card-badges">
          <span>{p.featured ? "FEATURED" : p.is_new ? "NEW" : "COLLECTION"}</span>
          <span>SAMPLE</span>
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
          {p.bedrooms !== null && (
            <span>
              <BedDouble size={16} />
              {p.bedrooms} Beds
            </span>
          )}
          {p.bathrooms !== null && (
            <span>
              <Bath size={16} />
              {p.bathrooms} Baths
            </span>
          )}
          <span>
            <Maximize size={14} />
            {p.area.toLocaleString("en-IN")} sq. ft.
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

export function JourneyCTA() {
  return (
    <section className="journey">
      <div className="container">
        <div>
          <p className="eyebrow">A NEW CHAPTER AWAITS</p>
          <h2>
            Your Next Property Journey
            <br />
            Starts Here.
          </h2>
          <p>Every great move starts with a conversation. Let’s make yours count.</p>
        </div>
        <Link className="button button-light" href="/contact">
          Let’s Talk About Your Property Goals <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function TextLink({
  to,
  label,
}: {
  to: "/" | "/properties" | "/about" | "/contact" | "/services";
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
        Explore Properties <MoveUpRight size={18} />
      </Link>
    </section>
  );
}

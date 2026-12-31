"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  MapPin,
  Maximize,
  LandPlot,
  LayoutGrid,
  Check,
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { price, type Property } from "@/lib/properties";
import { listingPhoto } from "@/lib/site";
import { project, nearby, sqm } from "@/lib/project";
import { AmenityGrid } from "./project";
import { EnquiryForm } from "./enquiry-form";
import { PropertyCard, SectionHeading } from "./common";

export function PropertyDetailsView({
  property,
  allProperties,
}: {
  property: Property;
  allProperties: Property[];
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [active, setActive] = useState(0);
  const galleryPhotos = [...new Set(property.gallery.map(listingPhoto))];

  return (
    <section className="container details-page" data-page-ready={ready}>
      <Link href="/properties" className="text-link">
        <ArrowLeft size={16} />
        Back to Plots
      </Link>
      <div className="details-heading">
        <div>
          <p className="eyebrow">
            {property.category} · {property.property_type}
          </p>
          <h1>{property.title}</h1>
          <p className="location">
            <MapPin size={16} />
            {property.location}
          </p>
        </div>
        <div>
          <strong>{price(property.price)}</strong>
          <small>Indicative rate · confirmed on enquiry</small>
        </div>
      </div>
      <div className="detail-gallery">
        <img
          className="gallery-main"
          src={galleryPhotos[active] ?? listingPhoto(property.image)}
          alt={`${property.title} view ${active + 1} — illustrative`}
          fetchPriority="high"
        />
        <div className="gallery-thumbs">
          {galleryPhotos.map((image, i) => (
            <button
              className={active === i ? "selected" : ""}
              key={image}
              disabled={!ready}
              aria-label={`View gallery photo ${i + 1}`}
              onClick={() => setActive(i)}
            >
              <img src={image} alt={`Illustrative photograph ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
      <div className="details-columns">
        <div>
          <div className="overview-specs">
            <span>
              <Maximize />
              <strong>{property.area.toLocaleString("en-IN")}</strong> sq. ft.
            </span>
            <span>
              <LandPlot />
              <strong>{sqm(property.area).toLocaleString("en-IN")}</strong> sq m
            </span>
            <span>
              <LayoutGrid />
              <strong>{property.property_type}</strong>
            </span>
          </div>
          <div className="detail-section">
            <h2>Plot Overview</h2>
            <div className="overview-info">
              <p>
                Plot ID<strong>VRE-{property.id.slice(0, 8).toUpperCase()}</strong>
              </p>
              <p>
                Block<strong>{property.property_type}</strong>
              </p>
              <p>
                Plot Type<strong>{property.category}</strong>
              </p>
              <p>
                Location<strong>{property.location}</strong>
              </p>
            </div>
          </div>
          <div className="detail-section">
            <h2>Land for your next chapter.</h2>
            <p>{property.description}</p>
          </div>
          <div className="detail-section">
            <h2>Plot Details</h2>
            <div className="amenities">
              {property.amenities.map((a) => (
                <span key={a}>
                  <Check size={18} />
                  {a}
                </span>
              ))}
            </div>
          </div>
          <div className="detail-section">
            <h2>Community Amenities</h2>
            <AmenityGrid />
          </div>
          <div className="detail-section">
            <h2>Location Information</h2>
            <p>
              {project.name} is at {project.location}.{" "}
              {nearby.map((n) => `${n.label}: ${n.value.toLowerCase()}`).join(" · ")}. Distances are
              approximate, as marked on the layout drawing.
            </p>
            <div className="detail-links">
              <a className="text-link" href={project.mapUrl} target="_blank" rel="noreferrer">
                <MapPin size={16} />
                Open in Google Maps
              </a>
              <Link className="text-link" href="/site-plan">
                See this plot on the site plan <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
        <aside className="enquiry-card">
          <p className="eyebrow">LET’S EXPLORE THE POSSIBILITIES</p>
          <h2>Interested in this plot?</h2>
          <p>
            Tell us what you have in mind.
            <br />
            Our next conversation starts here.
          </p>
          <EnquiryForm compact propertySlug={property.slug} interest={property.title} />
        </aside>
      </div>
      <div className="similar-properties">
        <SectionHeading eyebrow="MORE TO DISCOVER" title="Other Plot Sizes." />
        <div className="property-grid">
          {allProperties
            .filter((p) => p.slug !== property.slug)
            .toSorted(
              (a, b) =>
                Number(b.category === property.category) - Number(a.category === property.category),
            )
            .slice(0, 3)
            .map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
        </div>
      </div>
    </section>
  );
}

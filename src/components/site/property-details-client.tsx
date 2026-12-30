"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, BedDouble, Bath, Maximize, CarFront, Check, ArrowLeft } from "lucide-react";
import { price, type Property } from "@/lib/properties";
import { useHydrated } from "@/hooks/use-hydrated";
import { EnquiryForm } from "./enquiry-form";
import { PropertyCard, SectionHeading } from "./common";

export function PropertyDetailsClient({
  property,
  allProperties,
}: {
  property: Property;
  allProperties: Property[];
}) {
  const ready = useHydrated();
  const [active, setActive] = useState(0);
  const photos = [...new Set(property.gallery)];

  return (
    <section className="container details-page" data-page-ready={ready}>
      <Link href="/properties" className="text-link">
        <ArrowLeft size={16} />
        Back to Properties
      </Link>
      <div className="details-heading">
        <div>
          <p className="eyebrow">{property.category} · SAMPLE LISTING</p>
          <h1>{property.title}</h1>
          <p className="location">
            <MapPin size={16} />
            {property.location}
          </p>
        </div>
        <div>
          <strong>{price(property.price)}</strong>
          <small>Illustrative sample price</small>
        </div>
      </div>
      <div className="detail-gallery">
        <img
          className="gallery-main"
          src={photos[active] ?? property.image}
          alt={`${property.title} gallery view ${active + 1} — illustrative photography`}
          fetchPriority="high"
        />
        <div className="gallery-thumbs">
          {photos.map((image, i) => (
            <button
              type="button"
              className={active === i ? "selected" : ""}
              key={image}
              disabled={!ready}
              aria-label={`View gallery photo ${i + 1}`}
              onClick={() => setActive(i)}
            >
              <img src={image} alt={`Illustrative architectural view ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
      <div className="details-columns">
        <div>
          <div className="overview-specs">
            {property.bedrooms !== null && (
              <span>
                <BedDouble /> <strong>{property.bedrooms}</strong> Bedrooms
              </span>
            )}
            {property.bathrooms !== null && (
              <span>
                <Bath />
                <strong>{property.bathrooms}</strong> Bathrooms
              </span>
            )}
            <span>
              <Maximize />
              <strong>{property.area.toLocaleString("en-IN")}</strong> sq. ft.
            </span>
            <span>
              <CarFront />
              <strong>{property.parking ? "Available" : "Not specified"}</strong> Parking
            </span>
          </div>
          <div className="detail-section">
            <h2>Property Overview</h2>
            <div className="overview-info">
              <p>
                Property ID<strong>VRE-{property.id.slice(0, 8).toUpperCase()}</strong>
              </p>
              <p>
                Property Type<strong>{property.property_type}</strong>
              </p>
              <p>
                Category<strong>{property.category}</strong>
              </p>
              <p>
                Location<strong>{property.location}</strong>
              </p>
            </div>
          </div>
          <div className="detail-section">
            <h2>A space for your next chapter.</h2>
            <p>{property.description}</p>
          </div>
          <div className="detail-section">
            <h2>Key Features & Amenities</h2>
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
            <h2>Location Information</h2>
            <p>
              This sample collection focuses on Sultanpur Road, Lucknow. Exact addresses, distances
              and local amenities must be confirmed for any real property before making a decision.
            </p>
            <div className="map-placeholder">
              <MapPin size={28} />
              <strong>Sultanpur Road, Lucknow</strong>
              <span>Exact property map to be provided</span>
            </div>
          </div>
        </div>
        <aside className="enquiry-card">
          <p className="eyebrow">LET’S EXPLORE THE POSSIBILITIES</p>
          <h2>Interested in this property?</h2>
          <p>
            Tell us what you have in mind.
            <br />
            Our next conversation starts here.
          </p>
          <EnquiryForm compact propertySlug={property.slug} interest={property.title} />
        </aside>
      </div>
      <div className="similar-properties">
        <SectionHeading eyebrow="MORE TO DISCOVER" title="Other Possibilities Await." />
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

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ArrowDown, MapPin, Search, Quote } from "lucide-react";
import type { Property } from "@/lib/properties";
import { photos, propertyTypes, videos } from "@/lib/site";
import { trustPoints } from "@/lib/trust-points";
import { useHydrated } from "@/hooks/use-hydrated";
import { HeroVideo } from "@/components/site/home-video";
import { PropertyCard, SelectField, SectionHeading, TextLink, JourneyCTA } from "./common";

export function HomeClient({ properties }: { properties: Property[] }) {
  const ready = useHydrated();
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  return (
    <>
      <span hidden data-page-ready={ready} />
      <section className="hero">
        <img
          className="hero-photo"
          src={photos.estate}
          alt="An elegant contemporary home framed by palms — illustrative architecture"
          fetchPriority="high"
          width={1920}
          height={1080}
        />
        <HeroVideo src={videos.journey} poster={videos.journeyPoster} />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="hero-eyebrow">
            <span />
            YOUR TRUSTED REAL ESTATE PARTNER
          </p>
          <h1>
            Find More Than
            <br />a Property. Find Your
            <br />
            <em>Place in the Future.</em>
          </h1>
          <p className="hero-description">
            Discover thoughtfully selected residential and commercial properties with a team
            committed to making every property decision confident and rewarding.
          </p>
          <div className="hero-actions">
            <Link href="/properties" className="button button-gold">
              Explore Properties <ArrowUpRight size={18} />
            </Link>
            <Link href="/contact" className="button button-outline">
              Talk to Our Experts <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="hero-bottom">
            <a href="#featured" className="scroll-indicator">
              <span>
                <ArrowDown size={15} />
              </span>
              SCROLL TO DISCOVER
            </a>
            <span className="hero-caption">
              A considered address. An extraordinary life.
              <small>Illustrative architectural photography</small>
            </span>
          </div>
        </div>
      </section>
      <div className="container search-wrap">
        <form
          className="home-search"
          onSubmit={(e) => {
            e.preventDefault();
            const params = new URLSearchParams();
            if (location) params.set("q", location);
            if (type) params.set("type", type);
            if (budget) params.set("max", budget);
            const qs = params.toString();
            router.push(qs ? `/properties?${qs}` : "/properties");
          }}
        >
          <div className="search-location">
            <span className="field-label">YOUR PREFERRED LOCATION</span>
            <label>
              <MapPin size={18} />
              <input
                aria-label="Location"
                placeholder="Sultanpur Road, Lucknow"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>
          </div>
          <SelectField
            label="Property Type"
            value={type}
            onChange={setType}
            options={propertyTypes}
          />
          <div className="budget-select">
            <SelectField
              label="Budget"
              value={budget}
              onChange={setBudget}
              options={["5000000", "10000000", "20000000", "30000000"]}
            />
            <span className="budget-hint">Maximum budget in ₹</span>
          </div>
          <button type="submit" className="button" disabled={!ready}>
            <Search size={17} />
            Search Properties
          </button>
        </form>
      </div>
      <section className="section container" id="featured">
        <div className="section-top">
          <SectionHeading
            eyebrow="THE FEATURED COLLECTION"
            title={"Exceptional Properties.\nExtraordinary Possibilities."}
            description="A thoughtful selection of spaces to live, grow and invest in."
          />
          <TextLink to="/properties" label="View All Properties" />
        </div>
        <div className="property-grid">
          {properties
            .filter((p) => p.featured)
            .slice(0, 3)
            .map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
        </div>
        <p className="sample-note">
          A preview of possibilities. All listings and prices are sample data, not current offers.
        </p>
      </section>
      <section className="guidance">
        <div className="container guidance-grid">
          <div className="guidance-image">
            <img
              src={photos.interior}
              alt="A sunlit interior with thoughtful contemporary detailing"
              loading="lazy"
            />
            <div className="image-label">
              <span>THE VIDHI APPROACH</span>
              <p>
                Property is personal.
                <br />
                So is our approach.
              </p>
            </div>
          </div>
          <div className="guidance-copy">
            <SectionHeading
              eyebrow="CONFIDENCE IN EVERY DECISION"
              title="Real Estate Decisions Deserve the Right Guidance."
              description="Behind every property decision is a bigger life decision. We’re here to help you make it with clarity, care and confidence."
            />
            <div className="trust-grid">
              {trustPoints.map((t) => (
                <div key={t.title}>
                  <t.icon size={27} strokeWidth={1.3} />
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
            <TextLink to="/about" label="Discover the Vidhi Difference" />
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-top">
          <SectionHeading
            eyebrow="SPACES FOR EVERY ASPIRATION"
            title="Find Your Kind of Extraordinary."
          />
          <p className="side-description">
            A home. A business. A vision.
            <br />
            Discover a space that brings it to life.
          </p>
        </div>
        <div className="category-grid">
          {[
            {
              name: "Residential",
              title: "Residential Properties",
              image: photos.residence,
              label: "A SPACE TO BELONG",
            },
            {
              name: "Commercial",
              title: "Commercial Properties",
              image: photos.commercial,
              label: "A SPACE TO GROW",
            },
            {
              name: "Luxury Homes",
              title: "Luxury Homes",
              image: photos.villa,
              label: "A SPACE TO INSPIRE",
            },
            {
              name: "Plots & Land",
              title: "Plots & Land",
              image: photos.land,
              label: "A SPACE TO ENVISION",
            },
          ].map((c) => (
            <Link
              key={c.name}
              className="category-card"
              href={`/properties?category=${encodeURIComponent(c.name)}`}
            >
              <img src={c.image} alt={`${c.title} illustrative photography`} loading="lazy" />
              <div>
                <p>{c.label}</p>
                <h3>{c.title}</h3>
                <ArrowUpRight size={22} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="about-preview container">
        <div>
          <SectionHeading
            eyebrow="MORE THAN A PROPERTY PARTNER"
            title={"Building Trust.\nCreating Opportunities."}
          />
          <p>
            At Vidhi Real Estate, our focus is simple: understand what matters to you, help you
            explore the possibilities, and guide your next property decision with care.
          </p>
          <p>
            From a first home to a new investment, we believe the right relationship makes all the
            difference.
          </p>
          <TextLink to="/about" label="Discover Our Story" />
        </div>
        <div className="about-preview-image">
          <img
            src={photos.architecture}
            loading="lazy"
            alt="Sculptural architecture and considered lines"
          />
          <span>THOUGHTFUL SPACES. MEANINGFUL CONNECTIONS.</span>
        </div>
      </section>
      <JourneyCTA />
      <section className="section testimonials container">
        <SectionHeading
          eyebrow="RELATIONSHIPS THAT MATTER"
          title="The Best Stories Begin With Trust."
        />
        <p className="sample-note">
          Sample testimonials — replace with genuine client feedback before launch.
        </p>
        <div className="testimonial-grid">
          {[
            {
              text: "“The clarity and personal attention made the journey feel so much simpler. Every conversation brought us a step closer to the right home.”",
              name: "Sample homebuyer",
              tag: "RESIDENTIAL CONSULTATION",
            },
            {
              text: "“A thoughtful approach to understanding what we needed, rather than simply showing us more properties. That made all the difference.”",
              name: "Sample investor",
              tag: "PROPERTY CONSULTATION",
            },
            {
              text: "“We valued having someone help us look at the details and ask the right questions. It felt like a genuine partnership.”",
              name: "Sample business owner",
              tag: "COMMERCIAL CONSULTATION",
            },
          ].map((t) => (
            <article key={t.name}>
              <Quote size={28} />
              <p>{t.text}</p>
              <div>
                <span className="testimonial-avatar">
                  {t.name.split(" ")[1]?.[0]?.toUpperCase()}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.tag}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

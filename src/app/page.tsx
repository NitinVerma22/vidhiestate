import Link from "next/link";
import { ArrowUpRight, ArrowDown, Quote } from "lucide-react";
import { getAllProperties } from "@/lib/properties";
import { photos, buildMetadata } from "@/lib/site";
import { AmenityGrid, FactStrip } from "@/components/site/project";
import { HomeSearch } from "@/components/site/home-search";
import { PageReady } from "@/components/site/page-ready";
import {
  PropertyCard,
  SectionHeading,
  trustPoints,
  TextLink,
  JourneyCTA,
} from "@/components/site/common";

export const metadata = buildMetadata(
  "Plots in a Gated Community",
  "Residential and commercial plots in Vidhi World, a planned gated community near Sultanpur Road, Lucknow. See plot sizes, rates, amenities and the site plan.",
  photos.gate,
);

export default function HomePage() {
  const properties = getAllProperties();

  return (
    <>
      <PageReady />
      <section className="hero">
        <img
          className="hero-photo"
          src={photos.gate}
          alt="Vidhi Real Estate gated community entrance — illustrative render"
          fetchPriority="high"
          width={1920}
          height={1280}
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="hero-eyebrow">
            <span />
            VIDHI WORLD · GATED COMMUNITY
          </p>
          <h1>
            Find More Than
            <br />a Plot. Find Your
            <br />
            <em>Place in the Future.</em>
          </h1>
          <p className="hero-description">
            Residential and commercial plots in Vidhi World, a planned gated community with wide
            roads and green spaces, close to Sultanpur Road, Lucknow.
          </p>
          <div className="hero-actions">
            <Link href="/properties" className="button button-gold">
              Explore Plots <ArrowUpRight size={18} />
            </Link>
            <Link href="/site-plan" className="button button-outline">
              View Site Plan <ArrowUpRight size={18} />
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
              Your own land. A secure community.
              <small>Indian surroundings · Illustrative photography</small>
            </span>
          </div>
        </div>
      </section>
      <HomeSearch />
      <section className="section container" id="featured">
        <FactStrip />
        <div className="section-top">
          <SectionHeading
            eyebrow="FEATURED PLOTS"
            title={"Your Land.\nYour Plan."}
            description="Popular plot sizes in Vidhi World, ready for the home you have in mind."
          />
          <TextLink to="/properties" label="View All Plots" />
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
          Rates shown are indicative. Availability and the final rate are confirmed on enquiry.
          Photographs are illustrative.
        </p>
      </section>
      <section className="guidance">
        <div className="container guidance-grid">
          <div className="guidance-image">
            <img
              src={photos.park}
              alt="Landscaped park and walking pathway in a gated community — illustrative render"
              loading="lazy"
            />
            <div className="image-label">
              <span>THE VIDHI APPROACH</span>
              <p>
                Land is personal.
                <br />
                So is our approach.
              </p>
            </div>
          </div>
          <div className="guidance-copy">
            <SectionHeading
              eyebrow="CONFIDENCE IN EVERY DECISION"
              title="Buying a Plot Deserves the Right Guidance."
              description="A plot is where your home begins. We’re here to help you choose it with clarity, care and confidence."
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
            eyebrow="GATED COMMUNITY AMENITIES"
            title="Everything a Gated Community Should Offer."
          />
          <p className="side-description">
            Security, open space and
            <br />
            everyday essentials, planned in.
          </p>
        </div>
        <AmenityGrid />
      </section>
      <section className="plan-preview">
        <div className="container plan-preview-grid">
          <Link href="/site-plan" className="plan-preview-image">
            <img
              src={photos.layoutPlan}
              alt="Vidhi World layout plan showing plots, roads and green areas"
              loading="lazy"
              width={2200}
              height={3010}
            />
          </Link>
          <div>
            <SectionHeading
              eyebrow="THE SITE PLAN"
              title={"See Every Plot\nBefore You Visit."}
              description="Block A, Block B and the commercial plots are laid out along 9 m roads, with an 18 m main road and green areas around the community."
            />
            <ul className="plan-points">
              <li>98 residential plots, from 82 to 434 sq m</li>
              <li>2 commercial plots near the entrance</li>
              <li>Approx. 3 km from Lucknow–Sultanpur Road</li>
            </ul>
            <TextLink to="/site-plan" label="View the Full Site Plan" />
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-top">
          <SectionHeading eyebrow="CHOOSE YOUR PLOT" title="Find the Plot That Fits Your Plan." />
          <p className="side-description">
            A home. A shop. An investment.
            <br />
            Start with the right piece of land.
          </p>
        </div>
        <div className="category-grid">
          {[
            {
              href: `/properties?type=${encodeURIComponent("Block A")}`,
              title: "Block A Plots",
              image: photos.avenue,
              label: "62 RESIDENTIAL PLOTS",
            },
            {
              href: `/properties?type=${encodeURIComponent("Block B")}`,
              title: "Block B Plots",
              image: photos.playarea,
              label: "36 RESIDENTIAL PLOTS",
            },
            {
              href: `/properties?category=${encodeURIComponent("Commercial Plots")}`,
              title: "Commercial Plots",
              image: photos.streetlights,
              label: "2 COMMERCIAL PLOTS",
            },
          ].map((c) => (
            <Link key={c.title} className="category-card" href={c.href}>
              <img src={c.image} alt={`${c.title} — illustrative photograph`} loading="lazy" />
              <div>
                <p>{c.label}</p>
                <h3>{c.title}</h3>
                <ArrowUpRight size={22} />
              </div>
            </Link>
          ))}
          <Link className="category-card" href="/site-plan">
            <img
              src={photos.land}
              alt="Green open space in India — illustrative photograph"
              loading="lazy"
            />
            <div>
              <p>THE FULL LAYOUT</p>
              <h3>Site Plan</h3>
              <ArrowUpRight size={22} />
            </div>
          </Link>
        </div>
      </section>
      <section className="about-preview container">
        <div>
          <SectionHeading
            eyebrow="MORE THAN A PLOT"
            title={"Building Trust.\nCreating Opportunities."}
          />
          <p>
            At Vidhi Real Estate, our focus is simple: understand what matters to you, show you the
            plots that fit, and guide your decision with care.
          </p>
          <p>
            Whether it is land for your first home or a long-term investment, we believe the right
            relationship makes all the difference.
          </p>
          <TextLink to="/about" label="Discover Our Story" />
        </div>
        <div className="about-preview-image">
          <img
            src={photos.avenue}
            loading="lazy"
            alt="Tree-lined internal avenue road with residential plots — illustrative render"
          />
          <span>WIDE ROADS. GREEN SURROUNDINGS.</span>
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
              text: "“The clarity and personal attention made the journey feel so much simpler. Every conversation brought us a step closer to the right plot.”",
              name: "Sample plot buyer",
              tag: "RESIDENTIAL PLOT",
            },
            {
              text: "“A thoughtful approach to understanding what we needed, rather than simply showing us more plots. That made all the difference.”",
              name: "Sample investor",
              tag: "INVESTMENT CONSULTATION",
            },
            {
              text: "“We valued having someone help us look at the details and ask the right questions. It felt like a genuine partnership.”",
              name: "Sample business owner",
              tag: "COMMERCIAL PLOT",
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

import Link from "next/link";
import { ArrowUpRight, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import { Brand } from "./common";
import { siteNavLinks } from "@/lib/site";
import { PhotoCredits } from "./photo-credits";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Vidhi Real Estate home">
            <Brand />
          </Link>
          <p>
            Plots in a planned gated community.
            <br />
            Meaningful relationships.
            <br />A future that feels like you.
          </p>
          <div className="social-placeholders" aria-label="Social profiles not yet configured">
            <Instagram size={18} />
            <Linkedin size={18} />
            <Facebook size={18} />
            <span>Profiles coming soon</span>
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          {siteNavLinks.map((l) => (
            <Link key={l.to} href={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Our Plots</h3>
          {["Residential Plots", "Commercial Plots"].map((c) => (
            <Link href={`/properties?category=${encodeURIComponent(c)}`} key={c}>
              {c}
            </Link>
          ))}
          <Link href="/site-plan">Site Plan</Link>
        </div>
        <div>
          <h3>Let’s Connect</h3>
          <p className="footer-location">
            <MapPin size={16} />
            Vidhi World, Rasoolpur Tikaniyamau,
            <br />
            Mohanlalganj, Lucknow
          </p>
          <Link href="/contact" className="text-link">
            Start a conversation <ArrowUpRight size={15} />
          </Link>
          <p className="footer-note">
            Office and contact details
            <br />
            to be provided.
          </p>
        </div>
      </div>
      <PhotoCredits />
      <div className="container footer-bottom">
        <span>© 2026 Vidhi Real Estate. All rights reserved.</span>
        <span>Photographs are illustrative. Rates are indicative.</span>
        <span>Built around your future.</span>
      </div>
    </footer>
  );
}

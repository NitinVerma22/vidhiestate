"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { Brand } from "./common";

const links = [
  { to: "/", label: "Home" },
  { to: "/properties", label: "Properties" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const ready = useHydrated();
  const pathname = usePathname() ?? "/";
  const open = openPath === pathname;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="Vidhi Real Estate home">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((l) => {
            const active =
              l.to === "/" ? pathname === "/" : pathname === l.to || pathname.startsWith(`${l.to}/`);
            return (
              <Link key={l.to} href={l.to} className={active ? "active" : undefined}>
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/contact" className="button header-cta">
          Let’s Talk <ArrowUpRight size={16} />
        </Link>
        {ready && (
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X /> : <Menu />}
          </button>
        )}
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((l) => (
            <Link key={l.to} href={l.to} onClick={() => setOpenPath(null)}>
              {l.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Vidhi Real Estate home">
            <Brand />
          </Link>
          <p>
            Thoughtfully selected properties.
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
          {links.map((l) => (
            <Link key={l.to} href={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Our Collections</h3>
          {["Residential", "Commercial", "Luxury Homes", "Plots & Land"].map((c) => (
            <Link href={`/properties?category=${encodeURIComponent(c)}`} key={c}>
              {c}
            </Link>
          ))}
        </div>
        <div>
          <h3>Let’s Connect</h3>
          <p className="footer-location">
            <MapPin size={16} />
            Sultanpur Road, Lucknow
            <br />
            Our property focus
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
      <div className="container footer-bottom">
        <span>© 2026 Vidhi Real Estate. All rights reserved.</span>
        <span>Properties & photography shown are illustrative samples.</span>
        <span>Built around your future.</span>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./common";
import { siteNavLinks } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="Vidhi Real Estate home">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteNavLinks.map((l) => {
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
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        )}
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {siteNavLinks.map((l) => (
            <Link key={l.to} href={l.to}>
              {l.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

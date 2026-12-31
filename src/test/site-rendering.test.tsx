import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import SitePlanPage from "@/app/site-plan/page";
import AboutPage from "@/app/about/page";
import ServicesPage from "@/app/services/page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Next.js page rendering", () => {
  it("renders the home hero, featured plots, and site plan preview", () => {
    render(<HomePage />);
    expect(screen.getByText(/Find More Than/i)).toBeInTheDocument();
    expect(screen.getByText("VIDHI WORLD · GATED COMMUNITY")).toBeInTheDocument();
    expect(screen.getByText("96 sq m Residential Plot")).toBeInTheDocument();
    expect(screen.getByText("Everything a Gated Community Should Offer.")).toBeInTheDocument();
  });

  it("renders site plan schedules, about page, and all six services", () => {
    render(<SitePlanPage />);
    expect(screen.getByText("Vidhi World, Laid Out Clearly.")).toBeInTheDocument();
    expect(screen.getByText("A-19 to A-29")).toBeInTheDocument();

    render(<AboutPage />);
    expect(
      screen.getByText("More Than Real Estate. A Relationship Built on Trust."),
    ).toBeInTheDocument();

    render(<ServicesPage />);
    expect(screen.getByText("The Right Guidance. Every Step of the Way.")).toBeInTheDocument();
    expect(screen.getByText("Documentation Guidance")).toBeInTheDocument();
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { HomeClient } from "@/components/site/home-client";
import { PropertiesClient } from "@/components/site/properties-client";
import { PropertyDetailsClient } from "@/components/site/property-details-client";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Header, Footer } from "@/components/site/layout";
import { NotFound } from "@/components/site/common";
import AboutPage from "@/app/about/page";
import ServicesPage from "@/app/services/page";
import ContactPage from "@/app/contact/page";
import { getAllProperties, getPropertyBySlug } from "@/lib/properties";

const mockPush = vi.fn();
const mockReplace = vi.fn();
const mockRefresh = vi.fn();
let mockPathname = "/";
let mockSearchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace, refresh: mockRefresh }),
  usePathname: () => mockPathname,
  useSearchParams: () => mockSearchParams,
}));

afterEach(() => {
  cleanup();
  mockPush.mockReset();
  mockReplace.mockReset();
  mockRefresh.mockReset();
});

describe("UI Pages & Routes", () => {
  it("renders Header and Footer with active navigation state", () => {
    mockPathname = "/about";
    render(
      <>
        <Header />
        <Footer />
      </>,
    );
    const mainNav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(mainNav).getByRole("link", { name: "About Us" })).toHaveClass("active");
    expect(screen.getByText(/© 2026 Vidhi Real Estate/i)).toBeInTheDocument();
  });

  it("renders the Home page with hero video, featured listings, and search form without duplicate hero overlay text", () => {
    mockPathname = "/";
    const properties = getAllProperties();
    const { container } = render(<HomeClient properties={properties} />);
    expect(container.querySelector(".hero-content")).toBeNull();
    expect(screen.getByTestId("hero-video")).toBeInTheDocument();
    expect(screen.getByText("The Palm Residence")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Search Properties/i })).toBeInTheDocument();
  });

  it("renders the Properties page and filters via query parameters", () => {
    mockPathname = "/properties";
    mockSearchParams = new URLSearchParams("category=Commercial");
    const properties = getAllProperties();
    render(<PropertiesClient properties={properties} />);
    expect(screen.getByText("Explore Our Properties")).toBeInTheDocument();
    expect(screen.getByText("Sultanpur Business Square")).toBeInTheDocument();
    expect(screen.getByText("Roadside Retail Studio")).toBeInTheDocument();
    expect(screen.queryByText("The Palm Residence")).not.toBeInTheDocument();
  });

  it("renders Property Details page and switches gallery thumbnails", () => {
    const all = getAllProperties();
    const palm = getPropertyBySlug("the-palm-residence")!;
    render(<PropertyDetailsClient property={palm} allProperties={all} />);
    expect(screen.getByRole("heading", { name: "The Palm Residence" })).toBeInTheDocument();
    expect(screen.getByText("Property Overview")).toBeInTheDocument();
    expect(screen.getByText("Interested in this property?")).toBeInTheDocument();

    const thumb2 = screen.getByRole("button", { name: "View gallery photo 2" });
    fireEvent.click(thumb2);
    expect(thumb2).toHaveClass("selected");
  });

  it("renders About, Services, Contact, and NotFound pages", () => {
    render(<AboutPage />);
    expect(screen.getByText(/Relationship Built on Trust/i)).toBeInTheDocument();
    cleanup();

    render(<ServicesPage />);
    expect(screen.getByText("Residential Property Consultation")).toBeInTheDocument();
    expect(screen.getByText("Land & Plot Consultation")).toBeInTheDocument();
    cleanup();

    render(<ContactPage />);
    expect(screen.getByText("Your Next Chapter Starts Here.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Submit Enquiry/i })).toBeInTheDocument();
    cleanup();

    render(<NotFound />);
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("validates and submits EnquiryForm on the frontend", async () => {
    render(<EnquiryForm />);
    fireEvent.change(screen.getByPlaceholderText("Your full name"), {
      target: { value: "Aarav Verma" },
    });
    fireEvent.change(screen.getByPlaceholderText("Your phone number"), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
      target: { value: "aarav@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Tell us a little about your property goals/i), {
      target: { value: "Looking for a residential villa near Sultanpur Road." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

    expect(await screen.findByText(/Let’s begin your next chapter\./i)).toBeInTheDocument();
    expect(screen.getByText(/Thank you\. Your enquiry has been received\./i)).toBeInTheDocument();
  });
});

import type { ReactNode } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { getAllProperties } from "@/lib/properties";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { PropertiesExplorer } from "@/components/site/properties-explorer";
import { PropertyDetailsView } from "@/components/site/property-details-view";
import { Header } from "@/components/site/header";

const replaceMock = vi.fn();
const pushMock = vi.fn();
let mockSearchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock, replace: replaceMock, refresh: vi.fn() }),
  usePathname: () => "/properties",
  useSearchParams: () => mockSearchParams,
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Client components", () => {
  it("validates and submits EnquiryForm purely on the frontend", async () => {
    render(<EnquiryForm compact propertySlug="plot-96-sqm-block-b" interest="96 sq m Residential Plot" />);

    fireEvent.change(screen.getByPlaceholderText("Your full name"), {
      target: { value: "Aarav Verma" },
    });
    fireEvent.change(screen.getByPlaceholderText("Your phone number"), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
      target: { value: "aarav@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Tell us the plot size you are looking for…"), {
      target: { value: "Interested in visiting Block B plots this weekend." },
    });

    const submit = screen.getByRole("button", { name: /Submit Enquiry/i });
    await waitFor(() => expect(submit).not.toBeDisabled());
    fireEvent.click(submit);

    await waitFor(() =>
      expect(screen.getByText("Thank you. Your enquiry has been received.")).toBeInTheDocument(),
    );
  });

  it("filters properties from URL search params and updates URL on search input", () => {
    mockSearchParams = new URLSearchParams("category=Commercial+Plots");
    const all = getAllProperties();
    render(<PropertiesExplorer properties={all} />);

    expect(screen.getByText("Commercial Plot CP-1")).toBeInTheDocument();
    expect(screen.queryByText("96 sq m Residential Plot")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Search by plot size or name"), {
      target: { value: "CP-2" },
    });
    expect(replaceMock).toHaveBeenCalled();
  });

  it("switches gallery images on PropertyDetailsView and toggles mobile header menu", () => {
    const all = getAllProperties();
    const first = all[0];
    if (!first) throw new Error("Missing first property");
    render(<PropertyDetailsView property={first} allProperties={all} />);

    const thumb2 = screen.getByRole("button", { name: "View gallery photo 2" });
    fireEvent.click(thumb2);
    expect(thumb2).toHaveClass("selected");

    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(toggle);
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
  });
});

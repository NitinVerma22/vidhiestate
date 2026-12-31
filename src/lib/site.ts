import type { Metadata } from "next";
import layoutPlan from "@/assets/media/layout-plan.asset.json";
import layoutPlanPdf from "@/assets/documents/layout-plan.pdf.asset.json";

const hasExternalAssetsOrigin = Boolean(process.env.NEXT_PUBLIC_ASSETS_BASE_URL?.trim());

export const photos = {
  land: "/images/india-walkway.jpg",
  gate: "/images/india-gate.jpg",
  park: "/images/india-walkway.jpg",
  avenue: "/images/india-avenue.jpg",
  streetlights: "/images/india-playarea.jpg",
  playarea: "/images/india-park.jpg",
  walkway: "/images/india-walkway.jpg",
  layoutPlan: hasExternalAssetsOrigin ? layoutPlan.url : "/images/vidhi-world-layout-plan.svg",
};

export const documents = {
  layoutPlanPdf: hasExternalAssetsOrigin
    ? layoutPlanPdf.url
    : "/images/vidhi-world-layout-plan.svg",
};

// Presentation-only replacements keep the owner's stored listing media intact.
export function listingPhoto(source: string) {
  if (source.endsWith("/vidhi-entrance.jpg")) return photos.gate;
  if (source.endsWith("/vidhi-park.jpg")) return photos.park;
  if (source.endsWith("/vidhi-avenue.jpg")) return photos.avenue;
  if (source.endsWith("/vidhi-streetlights.jpg")) return photos.streetlights;
  if (source.endsWith("/vidhi-playarea.jpg")) return photos.playarea;
  if (source.endsWith("/vidhi-walkway.jpg")) return photos.walkway;
  if (source.endsWith("/vidhi-land.jpg")) return photos.land;
  return source;
}

export const business = { phone: "", email: "", address: "", whatsapp: "", mapUrl: "" };

export const siteNavLinks = [
  { to: "/", label: "Home" },
  { to: "/properties", label: "Plots" },
  { to: "/site-plan", label: "Site Plan" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export const categories = ["Residential Plots", "Commercial Plots"];

export const blocks = ["Block A", "Block B", "Commercial"];

export const services = [
  {
    title: "Residential Plots",
    short: "Land to build your own home.",
    image: photos.park,
    description:
      "Choose from residential plots in Block A and Block B of Vidhi World, in sizes to suit different budgets and plans.",
    benefits: [
      "Plot sizes from compact to large",
      "Wide internal roads and green areas",
      "Help choosing the right plot",
    ],
  },
  {
    title: "Commercial Plots",
    short: "Space for your business.",
    image: photos.streetlights,
    description:
      "Two commercial plots sit near the entrance of the project, for shops and business use.",
    benefits: [
      "Located near the project entrance",
      "On the 18 m main road",
      "Guidance on suitable use",
    ],
  },
  {
    title: "Site Visits",
    short: "See it before you decide.",
    image: photos.gate,
    description:
      "Walk the layout with us, see the roads and green areas, and stand on the plot you are considering.",
    benefits: [
      "Visits at a time that suits you",
      "The layout explained on site",
      "Answers to your questions",
    ],
  },
  {
    title: "Plot Selection Guidance",
    short: "The right plot for your plan.",
    image: photos.walkway,
    description:
      "Tell us your budget and what you want to build. We help you compare sizes, blocks and positions on the site plan.",
    benefits: ["Sizes compared side by side", "Clear rate and total cost", "No pressure to decide"],
  },
  {
    title: "Documentation Guidance",
    short: "Clarity on the paperwork.",
    image: photos.land,
    description:
      "We explain the steps from booking to registry in plain words, so you know what to expect.",
    benefits: ["Booking steps explained", "Registry process guidance", "Clear, written details"],
  },
  {
    title: "Investment Consultation",
    short: "Think long term.",
    image: photos.avenue,
    description:
      "Considering a plot as an investment? We talk through location, size and your goals with you.",
    benefits: [
      "Goal-focused conversation",
      "Location and size comparisons",
      "No guaranteed returns or forecasts",
    ],
  },
];

export function buildMetadata(title: string, description: string, image?: string): Metadata {
  const fullTitle = `${title} | Vidhi Real Estate`;
  const hasAbsoluteImage = Boolean(image?.startsWith("https://"));
  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      ...(hasAbsoluteImage && image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(hasAbsoluteImage && image ? { images: [image] } : {}),
    },
  };
}

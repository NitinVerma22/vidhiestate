import type { Metadata } from "next";

export const photos = {
  estate: "/images/vidhi-estate.webp",
  villa: "/images/vidhi-villa.webp",
  interior: "/images/vidhi-interior.webp",
  residence: "/images/vidhi-residence.webp",
  apartment: "/images/vidhi-apartment.webp",
  commercial: "/images/vidhi-commercial.webp",
  land: "/images/vidhi-land.webp",
  architecture: "/images/vidhi-architecture.webp",
};

export const videos = {
  journey: "/video/vidhi_property_journey.mp4",
  journeyPoster: "/images/vidhi_property_journey_poster.webp",
};

export const business = { phone: "", email: "", address: "", whatsapp: "", mapUrl: "" };

export const categories = ["Residential", "Commercial", "Luxury Homes", "Plots & Land"];

export const propertyTypes = [
  "Villa",
  "Apartment",
  "Independent House",
  "Penthouse",
  "Office",
  "Retail",
  "Plot",
];

export const services = [
  {
    title: "Residential Property Consultation",
    short: "A place to call your own.",
    image: photos.residence,
    description: "Explore homes that complement your lifestyle, priorities and aspirations.",
    benefits: [
      "Lifestyle-led property selection",
      "Location and budget guidance",
      "Clarity on your next steps",
    ],
  },
  {
    title: "Commercial Property Solutions",
    short: "Space for your next chapter.",
    image: photos.commercial,
    description: "Find the right setting for your business, from offices to retail spaces.",
    benefits: [
      "Business-focused space selection",
      "Connectivity and location review",
      "Support through the enquiry process",
    ],
  },
  {
    title: "Property Buying Assistance",
    short: "Move forward with confidence.",
    image: photos.interior,
    description: "Navigate your purchase with thoughtful guidance at every stage.",
    benefits: [
      "Personalised property shortlists",
      "Documentation coordination",
      "Transaction guidance",
    ],
  },
  {
    title: "Property Selling Assistance",
    short: "Give your property its moment.",
    image: photos.estate,
    description: "Present your property thoughtfully and connect with interested buyers.",
    benefits: [
      "Property presentation advice",
      "Buyer enquiry coordination",
      "Support through negotiations",
    ],
  },
  {
    title: "Investment Consultation",
    short: "See the bigger picture.",
    image: photos.architecture,
    description:
      "Consider property opportunities in the context of your goals and risk preferences.",
    benefits: [
      "Goal-focused consultation",
      "Location and property comparisons",
      "No guaranteed returns or forecasts",
    ],
  },
  {
    title: "Land & Plot Consultation",
    short: "Room for possibility.",
    image: photos.land,
    description:
      "Explore land and plot options with attention to access, intended use and documentation.",
    benefits: [
      "Plot selection guidance",
      "Access and suitability review",
      "Due-diligence coordination",
    ],
  },
];

export function buildMetadata(title: string, description: string, image?: string): Metadata {
  const fullTitle = `${title} | Vidhi Real Estate`;
  const hasHttpsImage = Boolean(image?.startsWith("https://"));

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      ...(hasHttpsImage && image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(hasHttpsImage && image ? { images: [image] } : {}),
    },
  };
}

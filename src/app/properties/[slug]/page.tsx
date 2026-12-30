import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProperties, getPropertyBySlug } from "@/lib/properties";
import { buildMetadata } from "@/lib/site";
import { PropertyDetailsClient } from "@/components/site/property-details-client";

export function generateStaticParams() {
  return getAllProperties().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return buildMetadata("Property not found", "The requested property is unavailable.");
  }

  return buildMetadata(
    property.title,
    `${property.title}: sample ${property.property_type.toLowerCase()} on ${property.location}. Explore the gallery and enquire with Vidhi Real Estate.`,
    property.image,
  );
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProperties = getAllProperties();
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return <PropertyDetailsClient property={property} allProperties={allProperties} />;
}

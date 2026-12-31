import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProperties, getPropertyBySlug } from "@/lib/properties";
import { buildMetadata, listingPhoto } from "@/lib/site";
import { project } from "@/lib/project";
import { PropertyDetailsView } from "@/components/site/property-details-view";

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
  return buildMetadata(
    property ? `${property.title}, ${property.property_type}` : "Plot not found",
    property
      ? `${property.title} in ${property.property_type} of Vidhi World, ${project.location}. See the size, indicative rate and amenities, and enquire with Vidhi Real Estate.`
      : "The requested plot is unavailable.",
    property ? listingPhoto(property.image) : undefined,
  );
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    notFound();
  }

  return <PropertyDetailsView property={property} allProperties={getAllProperties()} />;
}

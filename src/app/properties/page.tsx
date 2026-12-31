import { Suspense } from "react";
import { getAllProperties } from "@/lib/properties";
import { buildMetadata } from "@/lib/site";
import { Loading, PageIntro } from "@/components/site/common";
import { PropertiesExplorer } from "@/components/site/properties-explorer";

export const metadata = buildMetadata(
  "Plots in Vidhi World",
  "Residential and commercial plots in Vidhi World near Sultanpur Road, Lucknow. Filter by block and budget and see plot sizes and indicative rates.",
);

export default function PropertiesPage() {
  const properties = getAllProperties();

  return (
    <>
      <PageIntro
        eyebrow="PLOTS IN VIDHI WORLD"
        title="Explore Our Plots"
        description="Residential and commercial plots in a planned gated community. Choose the size and block that feel right for you."
      />
      <Suspense fallback={<Loading />}>
        <PropertiesExplorer properties={properties} />
      </Suspense>
    </>
  );
}

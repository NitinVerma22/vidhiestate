import { Suspense } from "react";
import { getAllProperties } from "@/lib/properties";
import { buildMetadata } from "@/lib/site";
import { Loading } from "@/components/site/common";
import { PropertiesClient } from "@/components/site/properties-client";

export const metadata = buildMetadata(
  "Explore Our Properties",
  "Explore sample homes, commercial spaces and plots around Sultanpur Road, Lucknow.",
);

export default function PropertiesPage() {
  const properties = getAllProperties();

  return (
    <Suspense fallback={<Loading />}>
      <PropertiesClient properties={properties} />
    </Suspense>
  );
}

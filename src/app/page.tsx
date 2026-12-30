import { getAllProperties } from "@/lib/properties";
import { buildMetadata, photos } from "@/lib/site";
import { HomeClient } from "@/components/site/home-client";

export const metadata = buildMetadata(
  "A Place for Your Future",
  "Discover thoughtfully selected residential and commercial properties with Vidhi Real Estate on Sultanpur Road, Lucknow.",
  photos.estate,
);

export default function HomePage() {
  const properties = getAllProperties();
  return <HomeClient properties={properties} />;
}

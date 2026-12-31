"use client";

import { PageError } from "@/components/site/page-error";

export default function PropertiesError({ reset }: { reset: () => void }) {
  return <PageError reset={reset} />;
}

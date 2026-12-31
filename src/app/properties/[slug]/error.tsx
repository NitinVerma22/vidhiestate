"use client";

import { PageError } from "@/components/site/page-error";

export default function PropertyDetailsError({ reset }: { reset: () => void }) {
  return <PageError reset={reset} />;
}

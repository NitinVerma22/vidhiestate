"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function PageError({ reset }: { reset: () => void }) {
  const router = useRouter();
  return (
    <div className="container loading">
      <h2>This page couldn’t be loaded.</h2>
      <p>Please try again, or return to our plots.</p>
      <button
        className="button"
        onClick={() => {
          router.refresh();
          reset();
        }}
      >
        Try again
      </button>
      <Link href="/properties" className="text-link">
        Explore Plots
      </Link>
    </div>
  );
}

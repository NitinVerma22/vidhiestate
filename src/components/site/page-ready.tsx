"use client";

import { useEffect, useState } from "react";

export function PageReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <span hidden data-page-ready={ready} />;
}

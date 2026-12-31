import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const assetsBaseUrl = process.env["NEXT_PUBLIC_ASSETS_BASE_URL"]?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  turbopack: {
    root: rootDir,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    if (!assetsBaseUrl) return [];
    return [
      {
        source: "/__l5e/assets-v1/:path*",
        destination: `${assetsBaseUrl}/__l5e/assets-v1/:path*`,
      },
    ];
  },
};

export default nextConfig;

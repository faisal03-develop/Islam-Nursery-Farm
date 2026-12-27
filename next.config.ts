import type { NextConfig } from "next";
import widths from "./src/config/photo-widths.json" with { type: "json" };

const nextConfig: NextConfig = {
  // Every page becomes a file in /out. Cloudflare serves files for free, and /worker handles orders.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: widths.small,
    deviceSizes: widths.screen,
  },
  // English and Urdu each have their own root layout, so the 404 page needs its own file.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

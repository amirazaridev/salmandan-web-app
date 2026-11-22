import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ... سایر تنظیمات فعلی شما
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  allowedDevOrigins: ["10.200.82.232", "192.168.1.246", "10.84.17.232"],
  cacheComponents: false,
  partialPrefetching: false,

  images: {
    qualities: [75, 100],
  },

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

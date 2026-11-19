import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ... سایر تنظیمات فعلی شما
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  allowedDevOrigins: ["10.200.82.232", "192.168.1.246"],
  cacheComponents: true,
  partialPrefetching: true,

  // این بخش را اضافه کنید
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

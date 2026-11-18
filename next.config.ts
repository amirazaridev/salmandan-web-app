import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // The production Docker image runs the standalone server. Dev keeps the
  // default output so hot reload and bind mounts work as usual.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  allowedDevOrigins:['10.84.17.232','192.168.1.246'],
  cacheComponents: true,
  partialPrefetching: true,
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

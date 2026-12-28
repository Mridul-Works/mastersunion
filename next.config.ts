import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Each section's script builds its DOM once on mount (lib/sections/*.js); Strict Mode's
  // double mount in dev would run them twice, so it is off. The scripts also guard themselves.
  reactStrictMode: false,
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

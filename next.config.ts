import type { NextConfig } from "next";

// Images, video and the prospectus PDF are still served by the live site.
// A file placed under public/ at the same path wins over these rewrites,
// so assets can be brought into the repo one at a time.
const ASSET_ORIGIN = "https://mastersunion.org";

const nextConfig: NextConfig = {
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
  async rewrites() {
    return [
      { source: "/assets/:path*", destination: `${ASSET_ORIGIN}/assets/:path*` },
      { source: "/__l5e/:path*", destination: `${ASSET_ORIGIN}/__l5e/:path*` },
      { source: "/media/:path*", destination: `${ASSET_ORIGIN}/media/:path*` },
      { source: "/ports/:path*", destination: `${ASSET_ORIGIN}/ports/:path*` },
    ];
  },
};

export default nextConfig;

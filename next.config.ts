import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Share pictures read their fonts from disk; make sure Vercel ships them
  outputFileTracingIncludes: {
    "/plate-card": ["./assets/fonts/**"],
    "/message-card": ["./assets/fonts/**"],
  },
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

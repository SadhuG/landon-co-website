import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    /* src/app/global-not-found.tsx: the 404 page for unmatched URLs, since the
       site's root layout lives in the (site) route group. */
    globalNotFound: true,
  },
  images: {
    /* Next's defaults plus 1440 and 1600, so laptop-width full-bleed photos
       (hero, project hero) don't jump straight to the 1920 file. */
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048, 3840],
    /* Content images come from Sanity's CDN (phase 13). */
    remotePatterns: [
      new URL(
        `https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/**`,
      ),
    ],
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

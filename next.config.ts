import type { NextConfig } from "next";

const DAY = 60 * 60 * 24;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /* React Compiler: skips needless re-renders in the interactive pieces
     (hero slides, drag cursor, menu, FAQ, enquiry form). Server-rendered
     content is unaffected. */
  reactCompiler: true,
  /* The standard cache timer every saved page and query uses. Publishing
     refreshes pages within seconds through the Sanity webhook
     (src/app/api/revalidate/route.ts), so this is only a safety net in case
     a webhook is lost. `stale`: how long a visitor's browser reuses a page
     it already has before asking again. */
  cacheLife: {
    default: { stale: 300, revalidate: DAY, expire: 30 * DAY },
  },
  experimental: {
    /* src/app/global-not-found.tsx: the 404 page for unmatched URLs, since the
       site's root layout lives in the (site) route group. */
    globalNotFound: true,
  },
  images: {
    /* Next's defaults plus 1440 and 1600, so laptop-width full-bleed photos
       (hero, project hero) don't jump straight to the 1920 file. */
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048, 3840],
    /* Content images come from Sanity's CDN (phase 13). An object, not
       new URL(): a URL pattern carries an empty query, so Next would refuse
       every file with one, such as an editor's crop (?rect=…). */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/**`,
      },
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

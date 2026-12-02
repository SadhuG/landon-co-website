/**
 * Published project addresses for the Proxy's 404 check (src/proxy.ts). The
 * Proxy runs before rendering and outside Next's `use cache`, so this keeps
 * the list in memory for a minute, like the pages' own cache.
 */
import { client } from "@/sanity/lib/client";
import { PROJECT_SLUGS_QUERY } from "@/sanity/lib/queries";

const KEEP_MS = 60_000;
let cached: { at: number; slugs: Promise<string[]> } | null = null;

export function sanityProjectSlugs(): Promise<string[]> {
  if (!cached || Date.now() - cached.at > KEEP_MS) {
    const slugs = client.fetch(PROJECT_SLUGS_QUERY).catch((err: unknown) => {
      cached = null; // try again on the next request
      throw err;
    });
    cached = { at: Date.now(), slugs };
  }
  return cached.slugs;
}

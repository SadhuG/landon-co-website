/**
 * The Sanity source as the site uses it, cached by Next.
 *
 * - Public site: published content. `<SanityLive>` refreshes the pages that
 *   use a document as soon as it is published; the 30 s `cacheLife` is a
 *   backstop for when nobody has the site open (this cache and the page's
 *   own each refresh after 30 s, so about a minute at worst).
 * - Dashboard preview (draft mode): drafts, with click-to-edit markers.
 *   Next re-runs cached functions on every request in draft mode and keeps
 *   nothing, so drafts never reach the public cache.
 */
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { sanityFetch } from "@/sanity/lib/live";
import { createSanitySource } from "./sanity-source";

const FRESH_WITHIN = { stale: 300, revalidate: 30, expire: 3600 };

async function fetchContent<T>(
  query: string,
  params: Record<string, string> = {},
): Promise<T> {
  "use cache";
  const { isEnabled: preview } = await draftMode();
  const { data } = await sanityFetch({
    query,
    params,
    perspective: preview ? "drafts" : "published",
    stega: preview,
  });
  cacheTag("sanity");
  cacheLife(FRESH_WITHIN);
  return data as T;
}

export const sanitySource = createSanitySource(fetchContent);

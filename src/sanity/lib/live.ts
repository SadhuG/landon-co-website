/**
 * Live content (next-sanity `defineLive`): `sanityFetch` tags every query
 * with the documents it read, and `<SanityLive>` (in the site layout)
 * refreshes exactly those pages when an editor publishes. In draft mode it
 * also streams unpublished edits into the dashboard preview.
 */
import { defineLive } from "next-sanity/live";
import { client } from "./client";
import { readToken } from "./token";

export const { sanityFetch, SanityLive } = defineLive({
  // Stega: invisible markers in text that let the preview's click-to-edit
  // overlays find the field. Only added in draft mode (see src/content/sanity.ts).
  client: client.withConfig({ stega: { studioUrl: "/admin" } }),
  serverToken: readToken || false,
  browserToken: readToken || false,
  strict: true,
});

/**
 * The viewer token for live preview (`.env.local`, never committed). Read on
 * the server only; `SanityLive` hands it to the browser just inside the
 * dashboard preview (draft mode), which is why it has viewer rights only.
 * Without it the site still works, showing published content only.
 */
export const readToken = process.env.SANITY_API_READ_TOKEN || "";

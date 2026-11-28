/**
 * Which URLs are 404s before rendering starts. With Cache Components on,
 * `notFound()` inside a page runs after the static shell has been sent, so
 * browsers get HTTP 200 for unknown project slugs; the Proxy (`src/proxy.ts`)
 * uses this check to answer them with a real 404 instead.
 */

/** The slug in `/projects/<slug>` (one segment, optional trailing slash), else null. */
export function projectSlugFromPath(pathname: string): string | null {
  const match = /^\/projects\/([^/]+)\/?$/.exec(pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

/** A project detail URL whose slug isn't a live project. */
export function isUnknownProject(
  pathname: string,
  liveSlugs: Iterable<string>,
): boolean {
  const slug = projectSlugFromPath(pathname);
  if (slug === null) return false;
  return !new Set(liveSlugs).has(slug);
}

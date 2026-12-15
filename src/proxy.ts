import { NextResponse, type NextRequest } from "next/server";
import { getProjectSlugs } from "@/content";
import { isUnknownProject } from "@/lib/not-found";

/**
 * Route that renders the site's 404 page with HTTP 404 (Next's built-in
 * not-found route, which uses `src/app/global-not-found.tsx`).
 */
export const NOT_FOUND_PATH = "/_not-found";

/**
 * Unknown project slugs (`/projects/neem-row-house`) get a real 404.
 *
 * With Cache Components on, the project page's own `notFound()` runs after
 * the static shell has been sent, so browsers would see the 404 page with
 * status 200 (Next docs, loading.md "Status codes"). The docs' answer is to
 * check the slug here, before rendering starts, and rewrite to a not-found
 * route. The check reads only the list of live slugs (`getProjectSlugs`).
 */
export async function proxy(request: NextRequest) {
  if (isUnknownProject(request.nextUrl.pathname, await getProjectSlugs())) {
    // The status is set here too: on Vercel the rewritten page otherwise
    // answers 200, and search engines would index the "not found" page.
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url), {
      status: 404,
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/projects/:slug",
};

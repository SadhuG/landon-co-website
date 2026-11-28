import { NextResponse, type NextRequest } from "next/server";
import { content } from "@/content";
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
 * route. The check reads only the list of live slugs.
 */
export async function proxy(request: NextRequest) {
  const projects = await content.getProjects();
  if (
    isUnknownProject(
      request.nextUrl.pathname,
      projects.map((p) => p.slug),
    )
  ) {
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/projects/:slug",
};

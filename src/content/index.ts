import type { ContentSource } from "./types";

export type * from "./types";

/**
 * Sanity when the project is configured (`NEXT_PUBLIC_SANITY_PROJECT_ID`),
 * otherwise the local files in docs/content and public/images. Loaded on
 * first use, so the Sanity settings are only read when Sanity is chosen.
 */
const useSanity = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

const source = (): Promise<ContentSource> =>
  useSanity
    ? import("./sanity").then((m) => m.sanitySource)
    : import("./local-source").then((m) => m.localSource);

/** The one place pages read content from. */
export const content: ContentSource = {
  getProjects: async () => (await source()).getProjects(),
  getProject: async (slug) => (await source()).getProject(slug),
  getStudio: async () => (await source()).getStudio(),
  getContact: async () => (await source()).getContact(),
  getHomepage: async () => (await source()).getHomepage(),
};

/**
 * The addresses of every live project, for the Proxy's 404 check. The Proxy
 * can't use the pages' cache, so it reads this lighter list instead.
 */
export const getProjectSlugs = async (): Promise<string[]> =>
  useSanity
    ? (await import("./sanity-slugs")).sanityProjectSlugs()
    : (await content.getProjects()).map((p) => p.slug);

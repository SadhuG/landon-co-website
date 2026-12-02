/**
 * Tests never reach Sanity: wherever the site would read the Sanity source,
 * it reads the local files (docs/content, public/images) instead. The
 * Sanity mapping itself is tested in tests/content/sanity-source.test.ts
 * against recorded query results.
 */
import { vi } from "vitest";

vi.mock("@/content/sanity", async () => {
  const { localSource } = await import("@/content/local-source");
  return { sanitySource: localSource };
});

vi.mock("@/content/sanity-slugs", async () => {
  const { localSource } = await import("@/content/local-source");
  return {
    sanityProjectSlugs: async () =>
      (await localSource.getProjects()).map((p) => p.slug),
  };
});

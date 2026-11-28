import { describe, expect, it } from "vitest";
import { isUnknownProject, projectSlugFromPath } from "@/lib/not-found";

describe("projectSlugFromPath", () => {
  it.each([
    ["/projects/villa-aranya", "villa-aranya"],
    ["/projects/villa-aranya/", "villa-aranya"],
    ["/projects/caf%C3%A9", "café"],
  ])("%s → %s", (path, slug) => {
    expect(projectSlugFromPath(path)).toBe(slug);
  });

  it.each(["/projects", "/projects/", "/projects/a/b", "/studio", "/"])(
    "%s is not a project page",
    (path) => {
      expect(projectSlugFromPath(path)).toBeNull();
    },
  );

  it("keeps a malformed escape instead of throwing", () => {
    expect(projectSlugFromPath("/projects/%E0%A4%A")).toBe("%E0%A4%A");
  });
});

describe("isUnknownProject", () => {
  const live = ["villa-aranya", "kiln-co-cafe"];

  it("lets live projects through", () => {
    expect(isUnknownProject("/projects/villa-aranya", live)).toBe(false);
    expect(isUnknownProject("/projects/kiln-co-cafe/", live)).toBe(false);
  });

  it("flags retired and made-up slugs", () => {
    expect(isUnknownProject("/projects/neem-row-house", live)).toBe(true);
    expect(isUnknownProject("/projects/not-a-project", live)).toBe(true);
  });

  it("ignores paths that aren't project pages", () => {
    expect(isUnknownProject("/projects", live)).toBe(false);
    expect(isUnknownProject("/terms", live)).toBe(false);
  });
});

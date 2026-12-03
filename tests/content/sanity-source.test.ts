/**
 * The Sanity source, fed with query results recorded from the live dataset
 * (tests/fixtures/sanity-results.json, `production`, 2026-12-02; Villa Aranya
 * main and court images updated 2026-12-03), must give
 * the pages exactly what the local source gives them, apart from where the
 * image files are served from.
 *
 * Set SANITY_LIVE_TEST=1 to run the same comparison against the live
 * dataset (needs the network; reads .env.local).
 */
import { stegaClean } from "next-sanity";
import { describe, expect, it } from "vitest";
import { localSource } from "@/content/local-source";
import {
  createSanitySource,
  toSiteImage,
  type SanityFetch,
} from "@/content/sanity-source";
import type { Project } from "@/content/types";
import {
  CONTACT_QUERY,
  HOMEPAGE_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_QUERY,
  STUDIO_QUERY,
} from "@/sanity/lib/queries";
import recorded from "../fixtures/sanity-results.json";
import stega from "../fixtures/sanity-stega.json";

type Recorded = typeof recorded;
type RecordedProject = Recorded["projects"][number];

/** A stand-in for Sanity that answers the site's five queries. */
function stubFetch(data: {
  projects: (RecordedProject | null)[];
  studio: unknown;
  contact: unknown;
  featured: string[];
  recentWork: string[];
}): SanityFetch {
  // A pick whose project isn't published resolves to nothing, and the
  // query's `[defined(@->_id)]` drops it.
  const pick = (slugs: string[]) =>
    slugs.flatMap((slug) => {
      const p = data.projects.find((x) => x?.slug === slug);
      return p ? [p] : [];
    });
  return async <T>(query: string, params?: Record<string, string>) => {
    const answers: Record<string, unknown> = {
      [PROJECTS_QUERY]: data.projects,
      [PROJECT_BY_SLUG_QUERY]:
        data.projects.find((p) => p?.slug === params?.slug) ?? null,
      [STUDIO_QUERY]: data.studio,
      [CONTACT_QUERY]: data.contact,
      [HOMEPAGE_QUERY]: {
        featured: pick(data.featured),
        recentWork: pick(data.recentWork),
      },
    };
    if (!(query in answers)) throw new Error(`Unexpected query: ${query}`);
    return answers[query] as T;
  };
}

const recordedFetch = stubFetch({
  projects: recorded.projects,
  studio: recorded.studio,
  contact: recorded.contact,
  featured: recorded.homepage.featured,
  recentWork: recorded.homepage.recentWork,
});
const sanity = createSanitySource(recordedFetch);

const CDN = "https://cdn.sanity.io/images/test-project/test/";

/** A project with every image's file address replaced by "<file>". */
function withoutFiles<T>(value: T): T {
  return JSON.parse(
    JSON.stringify(value, (key, v) => (key === "src" ? "<file>" : v)),
  ) as T;
}

describe("sanity source (recorded results)", () => {
  it("lists the 12 projects in the same order as the local source", async () => {
    const projects = await sanity.getProjects();
    expect(projects).toHaveLength(12);
    expect(projects[0].code).toBe("P—014");
    expect(projects.map((p) => p.slug)).toEqual(
      (await localSource.getProjects()).map((p) => p.slug),
    );
  });

  it("gives every project exactly what the local source gives", async () => {
    for (const local of await localSource.getProjects()) {
      const project = await sanity.getProject(local.slug);
      expect(project, local.slug).not.toBeNull();
      expect(withoutFiles(project), local.slug).toEqual(withoutFiles(local));
    }
  });

  it("serves every image from Sanity's CDN at its real size", async () => {
    const project = (await sanity.getProject("basalt-house")) as Project;
    const images = [
      project.mainImage,
      ...project.gallery.map((g) => g.image),
      ...project.drawings.map((d) => d.image),
    ];
    expect(images).toHaveLength(8);
    for (const img of images) {
      expect(img.src.startsWith(CDN), img.src).toBe(true);
      expect(img.src).toMatch(
        new RegExp(`-${img.width}x${img.height}\\.webp$`),
      );
    }
  });

  it("has the same studio, team and contact details", async () => {
    const studio = await sanity.getStudio();
    expect(studio.people).toHaveLength(8);
    expect(withoutFiles(studio)).toEqual(
      withoutFiles(await localSource.getStudio()),
    );
    expect(await sanity.getContact()).toEqual(await localSource.getContact());
  });

  it("has the same homepage picks", async () => {
    const home = await sanity.getHomepage();
    expect(home.featured).toHaveLength(4);
    expect(withoutFiles(home)).toEqual(
      withoutFiles(await localSource.getHomepage()),
    );
  });

  it("returns null for an unknown project", async () => {
    expect(await sanity.getProject("neem-row-house")).toBeNull();
  });
});

describe("homepage picks of deleted or unpublished projects (review focus 5)", () => {
  it("skips them and keeps the rest in order", async () => {
    // Villa Aranya deleted, Kanak Offices only a draft (not in the
    // published results): both are still picked on the homepage.
    const projects = recorded.projects.filter(
      (p) => p.slug !== "villa-aranya" && p.slug !== "kanak-offices",
    );
    const source = createSanitySource(
      stubFetch({
        projects,
        studio: recorded.studio,
        contact: recorded.contact,
        featured: recorded.homepage.featured,
        recentWork: recorded.homepage.recentWork,
      }),
    );
    const home = await source.getHomepage();
    expect(home.featured.map((p) => p.slug)).toEqual([
      "terrace-house",
      "studio-pavilion",
    ]);
    expect(home.recentWork).toHaveLength(8);
  });

  it("skips an empty pick even if the query lets one through", async () => {
    const fetch: SanityFetch = async <T>(query: string) =>
      (query === HOMEPAGE_QUERY
        ? { featured: [null, recorded.projects[0]], recentWork: null }
        : null) as T;
    const home = await createSanitySource(fetch).getHomepage();
    expect(home.featured.map((p) => p.slug)).toEqual([
      recorded.projects[0].slug,
    ]);
    expect(home.recentWork).toEqual([]);
  });
});

describe("images: crop and focus point", () => {
  const asset = {
    _id: "image-abc123-2000x1000-webp",
    url: null,
    metadata: { dimensions: { width: 2000, height: 1000 } },
  };

  it("uses the whole picture when nothing is cropped", () => {
    expect(toSiteImage({ alt: "A", crop: null, hotspot: null, asset })).toEqual(
      {
        src: `${CDN}abc123-2000x1000.webp`,
        alt: "A",
        width: 2000,
        height: 1000,
      },
    );
  });

  it("applies the editor's crop and moves the focus point into it", () => {
    const img = toSiteImage({
      alt: "B",
      crop: {
        _type: "sanity.imageCrop",
        top: 0,
        bottom: 0.5,
        left: 0.25,
        right: 0.25,
      },
      hotspot: {
        _type: "sanity.imageHotspot",
        x: 0.5,
        y: 0.25,
        width: 0.2,
        height: 0.2,
      },
      asset,
    });
    expect(img).toMatchObject({
      width: 1000,
      height: 500,
      hotspot: { x: 0.5, y: 0.5 },
    });
    expect(img?.src).toBe(`${CDN}abc123-2000x1000.webp?rect=500,0,1000,500`);
  });

  it("skips an image with no file", () => {
    expect(
      toSiteImage({ alt: "C", crop: null, hotspot: null, asset: null }),
    ).toBeNull();
  });
});

describe.runIf(process.env.SANITY_LIVE_TEST === "1")("live dataset", () => {
  it("matches the local source", async () => {
    const { config } = await import("dotenv");
    const { createClient } = await import("@sanity/client");
    const env: Record<string, string> = {};
    config({ path: ".env.local", processEnv: env, quiet: true });
    const client = createClient({
      projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: "2026-11-28",
      useCdn: false,
      perspective: "published",
    });
    const live = createSanitySource((query, params) =>
      client.fetch(query, params ?? {}),
    );
    expect(withoutFiles(await live.getProjects())).toEqual(
      withoutFiles(await localSource.getProjects()),
    );
    expect(withoutFiles(await live.getHomepage())).toEqual(
      withoutFiles(await localSource.getHomepage()),
    );
    expect(withoutFiles(await live.getStudio())).toEqual(
      withoutFiles(await localSource.getStudio()),
    );
    expect(await live.getContact()).toEqual(await localSource.getContact());
    // A pick of a project that doesn't exist is dropped by the query itself.
    const picks = await client.fetch<{ slug: string }[]>(
      `$picks[defined(@->_id)]->{ "slug": slug.current }`,
      {
        picks: [
          { _type: "reference", _ref: "project-999", _weak: true },
          { _type: "reference", _ref: "project-021", _weak: true },
        ],
      },
    );
    expect(picks).toEqual([{ slug: "basalt-house" }]);
  }, 30000);
});

describe("dashboard preview markers (stega)", () => {
  // Recorded with stega on (tests/fixtures/sanity-stega.json): every text
  // value carries invisible click-to-edit markers.
  const fetch: SanityFetch = async <T>(query: string) =>
    (query === CONTACT_QUERY
      ? stega.contact
      : query === PROJECT_BY_SLUG_QUERY
        ? stega.project
        : null) as T;
  const source = createSanitySource(fetch);
  const marked = (s: string) => stegaClean(s) !== s;

  it("keeps markers on text editors click (names, one-liners)", async () => {
    const project = (await source.getProject("basalt-house")) as Project;
    expect(marked(project.name)).toBe(true);
    expect(stegaClean(project.name)).toBe("Basalt House");
    expect(marked(project.oneLiner)).toBe(true);
  });

  it("strips them where text drives links or decisions", async () => {
    const project = (await source.getProject("basalt-house")) as Project;
    for (const value of [
      project.slug,
      project.code,
      project.type,
      project.services,
      project.mainImage.alt,
    ])
      expect(marked(value), value).toBe(false);
    expect(project.code).toBe("P—021");
    const contact = await source.getContact();
    expect(await localSource.getContact()).toMatchObject({
      phone: contact.phone,
      whatsapp: contact.whatsapp,
      email: contact.email,
      careers: contact.careers,
    });
  });
});

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import sizes from "@/content/image-sizes.json";
import { localSource } from "@/content/local-source";
import { SITE_IMAGES } from "@/content/site-images";
import type { SiteImage } from "@/content/types";

const PUBLIC = path.resolve(__dirname, "../../public");

function collectImages(value: unknown, out: SiteImage[] = []): SiteImage[] {
  if (Array.isArray(value)) value.forEach((v) => collectImages(v, out));
  else if (value && typeof value === "object") {
    const v = value as Record<string, unknown>;
    if (typeof v.src === "string" && typeof v.width === "number")
      out.push(v as unknown as SiteImage);
    else Object.values(v).forEach((x) => collectImages(x, out));
  }
  return out;
}

function expectServed(img: SiteImage) {
  expect(img.src.startsWith("/images/"), img.src).toBe(true);
  const file = path.join(PUBLIC, img.src);
  expect(existsSync(file), img.src).toBe(true);
  const size = imageSize(readFileSync(file));
  expect([size.width, size.height], img.src).toEqual([img.width, img.height]);
  expect(img.alt.length, `alt for ${img.src}`).toBeGreaterThan(0);
}

describe("local content source", () => {
  it("is the source pages use", () => {
    expect(content).toBe(localSource);
  });

  it("lists the 12 live projects, residential first, in the Projects page order", async () => {
    const projects = await content.getProjects();
    expect(projects).toHaveLength(12);
    expect(projects[0].code).toBe("P—014");
    expect(projects.map((p) => p.slug)).toEqual([
      "villa-aranya",
      "terrace-house",
      "stepwell-residence",
      "basalt-house",
      "haveli-restoration",
      "monsoon-pavilion",
      "the-linen-room",
      "kanak-offices",
      "banyan-studio",
      "studio-pavilion",
      "salt-house",
      "kiln-co-cafe",
    ]);
    const firstCommercial = projects.findIndex((p) => p.type === "commercial");
    expect(
      projects.slice(firstCommercial).every((p) => p.type === "commercial"),
    ).toBe(true);
  });

  it("gives Basalt House its four gallery images with the model last", async () => {
    const p = await content.getProject("basalt-house");
    expect(p?.gallery).toHaveLength(4);
    expect(p?.gallery.at(-1)?.caption).toBe(
      "The 1:50 model we built for the first presentation.",
    );
  });

  it("gives a main-only project one gallery item: main image + first caption", async () => {
    const p = await content.getProject("kiln-co-cafe");
    expect(p?.name).toBe("Kiln & Co. Café");
    expect(p?.gallery).toHaveLength(1);
    expect(p?.gallery[0].image.src).toBe(p?.mainImage.src);
  });

  it("returns null for retired or unknown projects", async () => {
    expect(await content.getProject("neem-row-house")).toBeNull();
    expect(await content.getProject("lakeview-duplex")).toBeNull();
    expect(await content.getProject("nope")).toBeNull();
  });

  it("picks the homepage projects", async () => {
    const home = await content.getHomepage();
    expect(home.featured.map((p) => p.slug)).toEqual([
      "villa-aranya",
      "terrace-house",
      "kanak-offices",
      "studio-pavilion",
    ]);
    expect(home.recentWork).toHaveLength(8);
    expect(home.recentWork[0].slug).toBe("basalt-house");
    expect(home.recentWork.slice(1).map((p) => p.slug)).toEqual([
      "stepwell-residence",
      "haveli-restoration",
      "monsoon-pavilion",
      "the-linen-room",
      "banyan-studio",
      "salt-house",
      "kiln-co-cafe",
    ]);
  });

  it("has the studio facts and eight people with portraits", async () => {
    const studio = await content.getStudio();
    expect(studio.people).toHaveLength(8);
    expect(studio.founded).toBe("2011");
    expect(studio.people[2].portrait.src).toBe(
      "/images/team/joseph-dsouza.webp",
    );
  });

  it("has the contact details", async () => {
    const c = await content.getContact();
    expect(c.email).toBe("hello@landon.co");
    expect(c.careers).toBe("careers@landon.co");
    expect(c.address).toHaveLength(2);
  });

  it("serves every image it returns from public/images with the right size", async () => {
    const all = collectImages([
      await content.getProjects(),
      await content.getStudio(),
      SITE_IMAGES,
    ]);
    expect(all.length).toBeGreaterThan(50);
    all.forEach(expectServed);
  });

  it("holds no jaali or retired-project images in public/images", () => {
    const walk = (d: string): string[] =>
      readdirSync(d).flatMap((f) => {
        const p = path.join(d, f);
        return statSync(p).isDirectory() ? walk(p) : [p];
      });
    const files = walk(path.join(PUBLIC, "images"));
    const listed = Object.keys(sizes)
      .map((src) => path.join(PUBLIC, src))
      .sort();
    expect(files.sort()).toEqual(listed);
    for (const f of files) {
      expect(f).not.toMatch(
        /jaali|pepper-vine|courtyard-house|neem-row-house|lakeview|jharokha|tamarind/i,
      );
      expect(f.endsWith(".webp"), f).toBe(true);
      const { width = 0, height = 0 } = imageSize(readFileSync(f));
      expect(Math.max(width, height), f).toBeLessThanOrEqual(2400);
    }
  });
});

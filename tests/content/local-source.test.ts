import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import sizes from "@/content/image-sizes.json";
import { localSource } from "@/content/local-source";
import { SITE_IMAGES } from "@/content/site-images";
import data from "../../docs/content/projects.json";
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
  it("is what pages read in tests (tests/setup.ts)", async () => {
    expect(await content.getProjects()).toBe(await localSource.getProjects());
    expect(await content.getHomepage()).toBe(await localSource.getHomepage());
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

  it("gives a project its shoot (01–04) in caption order, without the main image", async () => {
    const p = await content.getProject("kiln-co-cafe");
    expect(p?.name).toBe("Kiln & Co. Café");
    expect(p?.gallery.map((g) => g.image.src)).toEqual([
      "/images/projects/kiln-co-cafe/01.webp",
      "/images/projects/kiln-co-cafe/02.webp",
      "/images/projects/kiln-co-cafe/03.webp",
      "/images/projects/kiln-co-cafe/04.webp",
    ]);
    expect(p?.gallery[1].caption).toBe("The pottery shop on the mezzanine.");
  });

  it("gives every live project four served gallery photos, none of them the hero, captioned as in projects.json", async () => {
    const projects = await content.getProjects();
    expect(projects).toHaveLength(data.projects.length);
    for (const source of data.projects) {
      const p = projects.find((x) => x.code === source.code)!;
      expect(p, source.code).toBeDefined();
      expect(p.gallery, p.slug).toHaveLength(4);
      expect(
        p.gallery.map((g) => g.caption),
        p.slug,
      ).toEqual(source.captions);
      const srcs = p.gallery.map((g) => g.image.src);
      expect(new Set(srcs).size, p.slug).toBe(4);
      expect(srcs, p.slug).not.toContain(p.mainImage.src);
      for (const src of srcs)
        expect(existsSync(path.join(PUBLIC, src)), src).toBe(true);
    }
  });

  it("gives every live project four photos and three drawings, all captioned", async () => {
    for (const p of await content.getProjects()) {
      expect(p.gallery, p.slug).toHaveLength(4);
      expect(p.drawings, p.slug).toHaveLength(3);
      for (const item of [...p.gallery, ...p.drawings]) {
        expect(item.caption.trim().length, item.image.src).toBeGreaterThan(0);
      }
      p.drawings.forEach((d, i) =>
        expect(d.image.src).toBe(`/images/drawings/${p.slug}/${i + 1}.webp`),
      );
    }
  });

  it("writes gallery and drawing alt text as “<project name>, <caption>” without the full stop", async () => {
    for (const p of await content.getProjects()) {
      for (const item of [...p.gallery, ...p.drawings]) {
        expect(item.image.alt).toBe(
          `${p.name}, ${item.caption.replace(/\.$/, "")}`,
        );
        expect(item.image.alt.endsWith("."), item.image.alt).toBe(false);
      }
    }
    const salt = (await content.getProject("salt-house"))!;
    expect(salt.gallery[3].image.alt).toBe(
      "Salt House, Teak doors that weather silver",
    );
    const villa = (await content.getProject("villa-aranya"))!;
    expect(villa.drawings.map((d) => d.image.alt)).toEqual([
      "Villa Aranya, Site plan",
      "Villa Aranya, Ground floor plan",
      "Villa Aranya, Section through the court",
    ]);
  });

  it("never points a project picture at a jaali or retired-project file", async () => {
    for (const p of await content.getProjects()) {
      for (const img of [
        p.mainImage,
        ...p.gallery.map((g) => g.image),
        ...p.drawings.map((d) => d.image),
      ]) {
        expect(img.src).not.toMatch(
          /jaali|pepper-vine|courtyard-house|neem-row-house/i,
        );
        expect(existsSync(path.join(PUBLIC, img.src)), img.src).toBe(true);
      }
    }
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
      expect(Math.max(width, height), f).toBeLessThanOrEqual(3840);
    }
  });
});

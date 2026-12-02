import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import data from "../../docs/content/projects.json";
import {
  PROJECT_DRAWINGS,
  PROJECT_IMAGES,
  TEAM_PORTRAITS,
} from "../../scripts/import/images";
import {
  type AssetMap,
  galleryItems,
  imagePlan,
  projectId,
  toContactDoc,
  toHomepageDoc,
  toProjectDoc,
  toStudioDoc,
} from "../../scripts/import/mapping";

const ROOT = path.resolve(__dirname, "../..");
const ASSETS = path.join(ROOT, "assets/design");
const plan = imagePlan(data.projects, data.studio);
/** Every mapped file gets a fake asset id: "image-<path>". */
const fakeAssets: AssetMap = Object.fromEntries(
  [...plan.keys()].map((file) => [file, `image-${file}`]),
);
const basalt = data.projects.find((p) => p.code === "P—021")!;
const allPaths = [
  ...Object.values(PROJECT_IMAGES).flatMap((p) => [p.main, ...p.gallery]),
  ...Object.values(PROJECT_DRAWINGS).flatMap((ds) => ds.map((d) => d.file)),
  ...Object.values(TEAM_PORTRAITS),
];

describe("content import mapping", () => {
  it("turns a project code into a document id", () => {
    expect(projectId("P—021")).toBe("project-021");
  });

  it("maps only live projects and never a jaali file", () => {
    for (const p of data.projects) expect(PROJECT_IMAGES[p.code]).toBeDefined();
    for (const retired of data.unused) {
      expect(PROJECT_IMAGES[retired.code]).toBeUndefined();
      expect(PROJECT_DRAWINGS[retired.code]).toBeUndefined();
    }
    for (const file of [...allPaths, ...plan.keys(), ...plan.values()])
      expect(file).not.toMatch(/jaali/i);
  });

  it.skipIf(!existsSync(ASSETS))(
    "finds every mapped design file on disk",
    () => {
      for (const file of allPaths)
        expect(existsSync(path.join(ASSETS, file)), file).toBe(true);
    },
  );

  it("uploads the graded site file for every mapped design file", () => {
    expect([...plan.keys()].sort()).toEqual([...new Set(allPaths)].sort());
    for (const src of plan.values())
      expect(existsSync(path.join(ROOT, "public", src)), src).toBe(true);
  });

  it("maps Basalt House", () => {
    const doc = toProjectDoc(basalt, fakeAssets, "a0");
    expect(doc._id).toBe("project-021");
    expect(doc._type).toBe("project");
    expect(doc.type).toBe("residential");
    expect(doc.slug.current).toBe("basalt-house");
    expect(doc.orderRank).toBe("a0");
    expect(doc.gallery).toHaveLength(4);
    expect(doc.gallery[3].caption).toBe(basalt.captions[3]);
    expect(doc.drawings).toHaveLength(3);
    expect(doc.drawings[0].image.alt).toBe("Basalt House, Site plan");
    expect(doc.mainImage.asset._ref).toBe(
      "image-generated/basalt-house/set-a/a4-finished.png",
    );
    expect(doc.mainImage.alt).toBe("Basalt House, Pune, Maharashtra");
  });

  it("refuses a caption without a picture", () => {
    expect(() =>
      galleryItems(["a", "b", "c"], ["x.png"], { "x.png": "image-x" }, "Name"),
    ).toThrow();
  });

  it("refuses a picture that was never uploaded", () => {
    expect(() => galleryItems(["a"], ["x.png"], {}, "Name")).toThrow(/x\.png/);
  });

  it("gives every live project a main image, 4 photos and 3 drawings", () => {
    for (const p of data.projects) {
      const doc = toProjectDoc(p, fakeAssets, "a0");
      expect(doc.mainImage.asset._ref, p.code).toMatch(/^image-/);
      expect(doc.gallery, p.code).toHaveLength(4);
      expect(doc.drawings, p.code).toHaveLength(3);
      const gallery = doc.gallery.map((g) => g.image.asset._ref);
      expect(gallery, p.code).not.toContain(doc.mainImage.asset._ref);
      for (const item of [...doc.gallery, ...doc.drawings]) {
        expect(item.caption.trim(), p.code).not.toBe("");
        expect(item.image.alt, p.code).toMatch(new RegExp(`^${p.name}, `));
      }
    }
  });

  it("picks the homepage projects", () => {
    const doc = toHomepageDoc(data.projects);
    expect(doc._id).toBe("homepageProjects");
    expect(doc.featured.map((r) => r._ref)).toEqual([
      "project-014",
      "project-012",
      "project-011",
      "project-017",
    ]);
    expect(doc.recentWork[0]._ref).toBe("project-021");
    expect(doc.recentWork).toHaveLength(8);
    expect(doc.recentWork.map((r) => r._ref)).toEqual([
      "project-021",
      "project-008",
      "project-006",
      "project-018",
      "project-016",
      "project-009",
      "project-015",
      "project-010",
    ]);
  });

  it("maps the studio with 8 people and portraits", () => {
    const doc = toStudioDoc(data.studio, fakeAssets);
    expect(doc._id).toBe("studio");
    expect(doc.people).toHaveLength(8);
    for (const person of doc.people) {
      expect(person.portrait.asset._ref).toMatch(/^image-generated\/team\//);
      expect(person.portrait.alt).toBe(
        `Portrait of ${person.name}, ${person.role}`,
      );
    }
  });

  it("maps the contact details", () => {
    const doc = toContactDoc(data.studio);
    expect(doc._id).toBe("contactDetails");
    expect(doc.email).toBe("hello@landon.co");
    expect(doc.careers).toBe("careers@landon.co");
    expect(doc.address).toEqual(data.studio.address);
  });

  it("gives array items stable keys", () => {
    const a = toProjectDoc(basalt, fakeAssets, "a0");
    const b = toProjectDoc(basalt, fakeAssets, "a0");
    expect(b).toEqual(a);
    const keys = [...a.gallery, ...a.drawings].map((i) => i._key);
    expect(new Set(keys).size).toBe(keys.length);
    expect(toStudioDoc(data.studio, fakeAssets)).toEqual(
      toStudioDoc(data.studio, fakeAssets),
    );
    expect(toHomepageDoc(data.projects)).toEqual(toHomepageDoc(data.projects));
  });
});

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import data from "../../docs/content/projects.json";
import {
  PROJECT_DRAWINGS,
  PROJECT_IMAGES,
  TEAM_PORTRAITS,
} from "../../scripts/import/images";

const ASSETS = path.resolve(__dirname, "../../assets/design");
const allPaths = [
  ...Object.values(PROJECT_IMAGES).flatMap((p) => [p.main, ...p.gallery]),
  ...Object.values(PROJECT_DRAWINGS).flatMap((ds) => ds.map((d) => d.file)),
  ...Object.values(TEAM_PORTRAITS),
];

describe("image map", () => {
  it("has an entry for every live project and none for retired ones", () => {
    const live = data.projects.map((p) => p.code).sort();
    expect(Object.keys(PROJECT_IMAGES).sort()).toEqual(live);
    for (const retired of data.unused) {
      expect(PROJECT_IMAGES[retired.code]).toBeUndefined();
    }
  });

  it("gives every live project four photos and three captioned drawings", () => {
    const live = data.projects.map((p) => p.code).sort();
    expect(Object.keys(PROJECT_DRAWINGS).sort()).toEqual(live);
    for (const p of data.projects) {
      const files = PROJECT_IMAGES[p.code];
      expect(files.gallery, p.code).toHaveLength(4);
      expect(files.gallery, p.code).not.toContain(files.main);
      expect(p.captions, p.code).toHaveLength(4);
      expect(PROJECT_DRAWINGS[p.code], p.code).toHaveLength(3);
      for (const d of PROJECT_DRAWINGS[p.code])
        expect(d.caption.trim().length, d.file).toBeGreaterThan(0);
    }
  });

  it("has a portrait for every person", () => {
    const people = data.studio.people.map((p) => p.name).sort();
    expect(Object.keys(TEAM_PORTRAITS).sort()).toEqual(people);
  });

  it("never points at a jaali or retired-project file", () => {
    for (const p of allPaths) {
      expect(p).not.toMatch(
        /jaali|pepper-vine|courtyard-house|neem-row-house/i,
      );
    }
  });

  it.skipIf(!existsSync(ASSETS))(
    "copies drawing captions exactly from each captions.json",
    () => {
      for (const drawings of Object.values(PROJECT_DRAWINGS)) {
        const dir = path.posix.dirname(drawings[0].file);
        if (!dir.startsWith("generated/drawings/")) continue;
        const source = JSON.parse(
          readFileSync(path.join(ASSETS, dir, "captions.json"), "utf8"),
        );
        expect(
          drawings.map((d) => d.caption),
          dir,
        ).toEqual(source);
      }
    },
  );

  it.skipIf(!existsSync(ASSETS))("points only at files that exist", () => {
    for (const p of allPaths) {
      expect(existsSync(path.join(ASSETS, p)), p).toBe(true);
    }
  });
});

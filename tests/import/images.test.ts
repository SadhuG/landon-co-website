import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import data from "../../docs/content/projects.json";
import { PROJECT_IMAGES, TEAM_PORTRAITS } from "../../scripts/import/images";

const ASSETS = path.resolve(__dirname, "../../assets/design");
const allPaths = [
  ...Object.values(PROJECT_IMAGES).flatMap((p) => [p.main, ...p.gallery]),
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

  it.skipIf(!existsSync(ASSETS))("points only at files that exist", () => {
    for (const p of allPaths) {
      expect(existsSync(path.join(ASSETS, p)), p).toBe(true);
    }
  });
});

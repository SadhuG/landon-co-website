import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { colors } from "@/brand/tokens";

const cssName = (key: string) => (key === "ink15" ? "ink-15" : key);

describe("brand tokens", () => {
  it("has every brand colour as hex", () => {
    expect(Object.keys(colors)).toEqual([
      "ink",
      "paper",
      "limewash",
      "stone",
      "laterite",
      "ink15",
    ]);
    for (const value of Object.values(colors)) {
      expect(value).toMatch(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i);
    }
  });

  it("matches globals.css", () => {
    const css = readFileSync(
      fileURLToPath(new URL("../../src/app/globals.css", import.meta.url)),
      "utf8",
    );
    for (const [key, value] of Object.entries(colors)) {
      expect(css).toContain(`--color-${cssName(key)}: ${value}`);
    }
  });
});

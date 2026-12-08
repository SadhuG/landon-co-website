import { describe, expect, it } from "vitest";
import { trimToCrops } from "@/lib/site-image";

const SRC = "https://cdn.sanity.io/images/p/production/abc-3840x2560.webp";
const crops = {
  desktop: { x: 0.17, y: 0.4, w: 0.34, h: 0.29 },
  mobile: { x: 0.1965, y: 0.385, w: 0.287, h: 0.32 },
};

describe("trimToCrops", () => {
  it("asks Sanity for just the area both crops cover", () => {
    const out = trimToCrops(SRC, crops);
    expect(out).not.toBeNull();
    // Union: x 0.17–0.51, y 0.385–0.705 of 3840 × 2560.
    expect(new URL(out!.src).searchParams.get("rect")).toBe("653,986,1306,819");
  });

  it("re-expresses each crop inside the trimmed area", () => {
    const { crop } = trimToCrops(SRC, crops)!;
    expect(crop.desktop.x).toBeCloseTo(0);
    expect(crop.desktop.y).toBeCloseTo(0.015 / 0.32);
    expect(crop.desktop.w).toBeCloseTo(1);
    expect(crop.desktop.h).toBeCloseTo(0.29 / 0.32);
    expect(crop.mobile.x).toBeCloseTo(0.0265 / 0.34);
    expect(crop.mobile.y).toBeCloseTo(0);
    expect(crop.mobile.w).toBeCloseTo(0.287 / 0.34);
    expect(crop.mobile.h).toBeCloseTo(1);
  });

  it("crops inside an editor crop already on the URL", () => {
    const out = trimToCrops(`${SRC}?rect=100,200,2000,1000`, {
      desktop: { x: 0.5, y: 0.5, w: 0.5, h: 0.5 },
      mobile: { x: 0.5, y: 0.5, w: 0.5, h: 0.5 },
    });
    expect(new URL(out!.src).searchParams.get("rect")).toBe(
      "1100,700,1000,500",
    );
  });

  it("leaves local files alone (nothing to ask a CDN for)", () => {
    expect(trimToCrops("/images/projects/villa/a.webp", crops)).toBeNull();
  });
});

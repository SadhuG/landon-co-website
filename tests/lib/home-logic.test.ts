import { describe, expect, it } from "vitest";
import { relativeSlot, wrapIndex } from "@/lib/carousel";
import { validateEnquiry } from "@/lib/enquiry";
import { projectCodeLine } from "@/lib/project-code";
import { objectPosition } from "@/lib/site-image";

describe("projectCodeLine", () => {
  it("formats code, type and city in caps with single-spaced dots", () => {
    expect(
      projectCodeLine({
        code: "P—014",
        type: "residential",
        location: "Alibag, Maharashtra",
      }),
    ).toBe("P—014 · RESIDENTIAL · ALIBAG");
  });

  it("uses the whole location when it has no comma", () => {
    expect(
      projectCodeLine({ code: "P—015", type: "commercial", location: "Goa" }),
    ).toBe("P—015 · COMMERCIAL · GOA");
  });

  it("keeps a multi-word city whole", () => {
    expect(
      projectCodeLine({
        code: "P—016",
        type: "residential",
        location: "New Delhi, Delhi",
      }),
    ).toBe("P—016 · RESIDENTIAL · NEW DELHI");
  });
});

describe("carousel helpers", () => {
  it("wraps indexes in both directions", () => {
    expect(wrapIndex(8, 8)).toBe(0);
    expect(wrapIndex(-1, 8)).toBe(7);
    expect(wrapIndex(3, 8)).toBe(3);
  });

  it("gives each card a slot relative to the active one, -n/2 … n/2-1", () => {
    // Figma "Active=03" of 08: 01 far left, 02 near left, 04 near right, 05 far right.
    const slots = Array.from({ length: 8 }, (_, i) => relativeSlot(i, 2, 8));
    expect(slots).toEqual([-2, -1, 0, 1, 2, 3, -4, -3]);
  });

  it("wraps neighbours around the ends (Active=01 shows 08 on the left)", () => {
    expect(relativeSlot(7, 0, 8)).toBe(-1);
    expect(relativeSlot(1, 7, 8)).toBe(2);
  });
});

describe("objectPosition", () => {
  it("uses the hotspot as a percentage", () => {
    expect(
      objectPosition({
        src: "/a.webp",
        alt: "",
        width: 1,
        height: 1,
        hotspot: { x: 0.25, y: 0.6 },
      }),
    ).toBe("25% 60%");
  });

  it("centres images without a hotspot", () => {
    expect(
      objectPosition({ src: "/a.webp", alt: "", width: 1, height: 1 }),
    ).toBe("50% 50%");
  });
});

describe("validateEnquiry", () => {
  const ok = {
    name: "Asha Kulkarni",
    email: "asha@example.com",
    phone: "+91 98765 43210",
    service: "Architecture",
    message: "A two-storey house on a 3,000 sq ft plot in Baner.",
  };

  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(ok)).toEqual({ ok: true, errors: {} });
  });

  it("needs a name, an email and a message", () => {
    const result = validateEnquiry({
      ...ok,
      name: " ",
      email: "",
      message: "",
    });
    expect(result.ok).toBe(false);
    expect(Object.keys(result.errors).sort()).toEqual([
      "email",
      "message",
      "name",
    ]);
  });

  it("rejects an email without an @ and a domain", () => {
    expect(
      validateEnquiry({ ...ok, email: "asha@" }).errors.email,
    ).toBeTruthy();
    expect(
      validateEnquiry({ ...ok, email: "asha.example.com" }).errors.email,
    ).toBeTruthy();
  });

  it("keeps phone and service optional, but checks a phone that is given", () => {
    expect(validateEnquiry({ ...ok, phone: "", service: "" }).ok).toBe(true);
    expect(
      validateEnquiry({ ...ok, phone: "call me" }).errors.phone,
    ).toBeTruthy();
  });
});

describe("service tile shapes", () => {
  it("rescales a path to 0–1 units, x by width and y by height", async () => {
    const { toUnitPath } =
      await import("@/components/sections/home/service-shapes");
    expect(toUnitPath("M 0 0 L 200 100 C 100 50 -20 0 0 100 Z", 200, 100)).toBe(
      "M 0 0 L 1 1 C 0.5 0.5 -0.1 0 0 1 Z",
    );
  });

  it("keeps every desktop and mobile tile inside its grid", async () => {
    const { DESKTOP, MOBILE } =
      await import("@/components/sections/home/service-shapes");
    for (const layout of [DESKTOP, MOBILE])
      for (const t of Object.values(layout.tiles)) {
        expect(t.x + t.w).toBeLessThanOrEqual(layout.grid.w + 0.05);
        expect(t.y + t.h).toBeLessThanOrEqual(layout.grid.h + 0.05);
      }
  });
});

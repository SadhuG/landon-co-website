import { describe, expect, it } from "vitest";
import { localSource } from "@/content/local-source";
import { deliverableImage } from "@/content/site-images";
import { processSteps } from "@/copy/process";
import { compare, services } from "@/copy/services";
import { serviceLinks } from "@/lib/projects";
import { stepHash, stepIndexFromHash } from "@/lib/process";
import { activeIndex, isStuck } from "@/lib/scroll-spy";
import { services as homeServices } from "@/copy/home";
import { footerColumns } from "@/copy/shell";

describe("process panel hash", () => {
  it("builds #step-NN from a step number", () => {
    expect(stepHash("03")).toBe("#step-03");
  });

  it("opens the matching panel for #step-01 … #step-05", () => {
    expect(stepIndexFromHash("#step-01", 5)).toBe(0);
    expect(stepIndexFromHash("#step-03", 5)).toBe(2);
    expect(stepIndexFromHash("#step-05", 5)).toBe(4);
    expect(stepIndexFromHash("step-05", 5)).toBe(4);
  });

  it("ignores other hashes and out-of-range steps", () => {
    expect(stepIndexFromHash("", 5)).toBeNull();
    expect(stepIndexFromHash("#concept-design", 5)).toBeNull();
    expect(stepIndexFromHash("#step-00", 5)).toBeNull();
    expect(stepIndexFromHash("#step-06", 5)).toBeNull();
    expect(stepIndexFromHash("#step-3", 5)).toBeNull();
    expect(stepIndexFromHash("#step-03x", 5)).toBeNull();
  });

  it("round-trips every step", () => {
    processSteps.forEach((s, i) => {
      expect(stepIndexFromHash(stepHash(s.number), processSteps.length)).toBe(
        i,
      );
    });
  });
});

describe("activeIndex (which picture or step is being read)", () => {
  it("is the last item whose top has reached the reading line", () => {
    expect(activeIndex([100, 700, 1300], 450)).toBe(0);
    expect(activeIndex([-400, 200, 800], 450)).toBe(1);
    expect(activeIndex([-1200, -600, 0], 450)).toBe(2);
  });

  it("counts an item exactly on the line as reached", () => {
    expect(activeIndex([0, 450], 450)).toBe(1);
  });

  it("stays on the first item before anything reaches the line", () => {
    expect(activeIndex([600, 1200], 450)).toBe(0);
    expect(activeIndex([], 450)).toBe(0);
  });
});

describe("isStuck (process step bar)", () => {
  it("sticks once the bar's top would pass under the nav", () => {
    // Section top = where the bar's segments sit; the stuck bar has 16 px above them.
    expect(isStuck(200, 99, 16)).toBe(false);
    expect(isStuck(116, 99, 16)).toBe(false);
    expect(isStuck(115, 99, 16)).toBe(true);
    expect(isStuck(-500, 99, 16)).toBe(true);
  });
});

describe("process steps", () => {
  it("has five steps numbered 01–05 with three deliverables each", () => {
    expect(processSteps.map((s) => s.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
    ]);
    for (const s of processSteps) expect(s.deliverables).toHaveLength(3);
  });

  it("links each step's ↓ line to the next step's section", () => {
    processSteps.forEach((s, i) => {
      const next = processSteps[i + 1];
      expect(s.next).toBe(next?.id);
    });
  });

  it("never mentions a duration", () => {
    const text = JSON.stringify(processSteps);
    expect(text).not.toMatch(/\b\d+\s*(day|week|month|year)s?\b/i);
  });

  it("resolves every picture to an image file", () => {
    for (const s of processSteps) {
      expect(deliverableImage(s.image).src).toMatch(/\.webp$/);
      for (const d of s.deliverables)
        expect(deliverableImage(d.image).src).toMatch(/\.webp$/);
    }
  });
});

describe("services", () => {
  it("has the four services with the ids other pages link to", () => {
    const ids = services.map((s) => s.id);
    expect(ids).toEqual([
      "architecture",
      "interior",
      "construction",
      "turn-key",
    ]);

    const linked = [
      ...footerColumns.flatMap((c) => c.links.map((l) => l.href)),
      ...homeServices.tiles.map((t) => t.href),
      ...serviceLinks("Architecture, Interior, Construction, Turn-key").map(
        (l) => l.href,
      ),
    ].filter((h) => h.startsWith("/services#"));
    expect(linked.length).toBeGreaterThan(0);
    for (const href of linked) expect(ids).toContain(href.split("#")[1]);
  });

  it("links each example to a real project page", async () => {
    const slugs = (await localSource.getProjects()).map((p) => p.slug);
    for (const s of services) expect(slugs).toContain(s.example.slug);
  });

  it("gives every service four pictures that resolve to files", () => {
    for (const s of services) {
      expect(s.pictures).toHaveLength(4);
      for (const p of s.pictures)
        expect(deliverableImage(p.image).src).toMatch(/\.webp$/);
    }
  });

  it("marks Turn-key as including every row of the comparison", () => {
    for (const row of compare.rows) expect(row.includes).toContain("turn-key");
  });
});

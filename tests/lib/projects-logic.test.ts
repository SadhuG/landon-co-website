import { describe, expect, it } from "vitest";
import { content, type Project } from "@/content";
import { projectDrawings } from "@/content/site-images";
import {
  cardSpans,
  galleryRows,
  groupByType,
  moreProjects,
  serviceLinks,
} from "@/lib/projects";

const all = () => content.getProjects();
const slugs = (ps: Project[]) => ps.map((p) => p.slug);

describe("groupByType", () => {
  it("puts Residential (7) before Commercial (5) in Figma's card order", async () => {
    const groups = groupByType(await all());
    expect(groups.map((g) => [g.type, g.projects.length])).toEqual([
      ["residential", 7],
      ["commercial", 5],
    ]);
    expect(slugs(groups[0].projects)).toEqual([
      "villa-aranya",
      "terrace-house",
      "stepwell-residence",
      "basalt-house",
      "haveli-restoration",
      "monsoon-pavilion",
      "the-linen-room",
    ]);
    expect(slugs(groups[1].projects)).toEqual([
      "kanak-offices",
      "banyan-studio",
      "studio-pavilion",
      "salt-house",
      "kiln-co-cafe",
    ]);
  });

  it("leaves out a type with no projects", async () => {
    const residential = (await all()).filter((p) => p.type === "residential");
    expect(groupByType(residential).map((g) => g.type)).toEqual([
      "residential",
    ]);
  });
});

describe("cardSpans", () => {
  it("matches Figma: 7 = W n · n n n · n W, 5 = W n · n n n", () => {
    expect(cardSpans(7)).toEqual([2, 1, 1, 1, 1, 1, 2]);
    expect(cardSpans(5)).toEqual([2, 1, 1, 1, 1]);
  });

  it("fills every row with no stray slot for any count", () => {
    for (let n = 1; n <= 14; n++) {
      const spans = cardSpans(n);
      expect(spans).toHaveLength(n);
      expect(spans.reduce((a, b) => a + b, 0) % 3, `n=${n}`).toBe(0);
    }
  });
});

describe("moreProjects", () => {
  const featured = [
    "villa-aranya",
    "terrace-house",
    "kanak-offices",
    "studio-pavilion",
  ];

  it("shows Figma's three for Villa Aranya", async () => {
    const list = await all();
    const villa = list.find((p) => p.slug === "villa-aranya")!;
    expect(slugs(moreProjects(list, villa, featured))).toEqual([
      "stepwell-residence",
      "basalt-house",
      "haveli-restoration",
    ]);
  });

  it("never shows the current project or another type, always three", async () => {
    const list = await all();
    for (const p of list) {
      const more = moreProjects(list, p, featured);
      expect(more, p.slug).toHaveLength(3);
      expect(more.every((m) => m.type === p.type && m.slug !== p.slug)).toBe(
        true,
      );
    }
  });

  it("fills with homepage projects when there aren't enough others", async () => {
    const list = await all();
    const salt = list.find((p) => p.slug === "salt-house")!;
    // Commercial: Kanak, Banyan, Studio Pavilion, Salt, Kiln; two are homepage picks.
    expect(slugs(moreProjects(list, salt, featured))).toEqual([
      "kiln-co-cafe",
      "banyan-studio",
      "kanak-offices",
    ]);
  });
});

describe("serviceLinks", () => {
  it("links each service to its section on the Services page", () => {
    expect(serviceLinks("Turn-key")).toEqual([
      { label: "Turn-key", href: "/services#turn-key" },
    ]);
    expect(serviceLinks("Architecture, Interior")).toEqual([
      { label: "Architecture", href: "/services#architecture" },
      { label: "Interior", href: "/services#interior" },
    ]);
  });
});

describe("galleryRows", () => {
  it("lays Villa Aranya out as Figma: full, pair, image + client words", async () => {
    const villa = (await content.getProject("villa-aranya"))!;
    const rows = galleryRows(villa);
    expect(rows.map((r) => r.kind)).toEqual(["full", "pair", "note"]);
    expect(rows[0].items[0]?.caption).toBe(
      "The central court, looking down the slope.",
    );
  });

  it("never repeats the hero photo", async () => {
    const basalt = (await content.getProject("basalt-house"))!;
    const rows = galleryRows(basalt);
    const srcs = rows.flatMap((r) => r.items.map((i) => i.image.src));
    expect(srcs).not.toContain(basalt.mainImage.src);
    expect(rows.map((r) => r.kind)).toEqual(["full", "pair", "quote"]);
  });

  it("gives a one-photo project only the client words, no empty slots", async () => {
    const salt = (await content.getProject("salt-house"))!;
    expect(galleryRows(salt)).toEqual([{ kind: "quote", items: [] }]);
  });
});

describe("project drawings", () => {
  it("only Villa Aranya has drawings (they are its plans)", async () => {
    for (const p of await all()) {
      expect(Boolean(projectDrawings[p.slug]), p.slug).toBe(
        p.slug === "villa-aranya",
      );
    }
    expect(projectDrawings["villa-aranya"]!.map((d) => d.caption)).toEqual([
      "Site plan",
      "Ground floor plan",
      "Section through the court",
    ]);
  });
});

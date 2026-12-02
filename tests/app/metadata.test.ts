import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { generateMetadata } from "@/app/(site)/projects/[slug]/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { content } from "@/content";
import {
  DEFAULT_OG_IMAGE,
  pageMetadata,
  projectOgImage,
  SITE_URL,
} from "@/lib/site-meta";

const PUBLIC = path.resolve(__dirname, "../../public");
const props = (slug: string) =>
  ({ params: Promise.resolve({ slug }) }) as PageProps<"/projects/[slug]">;

describe("site metadata", () => {
  it("defaults the site URL to the placeholder domain", () => {
    expect(SITE_URL).toBe(
      process.env.NEXT_PUBLIC_SITE_URL || "https://landon.co",
    );
  });

  it("robots.txt allows the site and keeps the dashboard out", () => {
    const r = robots();
    expect(r.rules).toMatchObject({
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    });
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it("the sitemap lists every page and all 12 projects, and not the sent page", async () => {
    const urls = (await sitemap()).map(
      (e) => e.url.replace(SITE_URL, "") || "/",
    );
    for (const page of [
      "/",
      "/projects",
      "/services",
      "/process",
      "/studio",
      "/contact",
      "/terms",
      "/privacy",
    ])
      expect(urls).toContain(page);
    const projects = await content.getProjects();
    expect(projects).toHaveLength(12);
    for (const p of projects) expect(urls).toContain(`/projects/${p.slug}`);
    expect(urls).not.toContain("/contact/sent");
    expect(urls.some((u) => /neem-row-house|admin/.test(u))).toBe(false);
  });

  it("gives a page its title, description, canonical address and share image", () => {
    const m = pageMetadata({
      title: "Studio",
      description: "d",
      path: "/studio",
    });
    expect(m.title).toBe("Studio · Landon & Co.");
    expect(m.alternates?.canonical).toBe("/studio");
    expect(m.openGraph).toMatchObject({
      title: "Studio · Landon & Co.",
      url: "/studio",
      description: "d",
    });
    expect(JSON.stringify(m.openGraph?.images)).toContain(DEFAULT_OG_IMAGE);
  });

  it("a project page shares its own main image", async () => {
    const m = await generateMetadata(props("salt-house"));
    expect(m.title).toBe("Salt House · Landon & Co.");
    expect(JSON.stringify(m.openGraph?.images)).toContain(
      "/og/projects/salt-house.jpg",
    );
  });

  it("a project from Sanity shares its main image cropped on Sanity's CDN", () => {
    const src =
      "https://cdn.sanity.io/images/p/d/abc-2000x1000.webp?rect=500,0,1000,500";
    const image = { src, alt: "", width: 1000, height: 500 };
    expect(projectOgImage("x", image)).toBe(
      `${src}&w=1200&h=630&fit=crop&fm=jpg`,
    );
    expect(projectOgImage("x", { ...image, hotspot: { x: 0.3, y: 0.6 } })).toBe(
      `${src}&w=1200&h=630&fit=crop&fm=jpg&crop=focalpoint&fp-x=0.3&fp-y=0.6`,
    );
  });

  it("every share image exists in public/og", async () => {
    expect(existsSync(path.join(PUBLIC, DEFAULT_OG_IMAGE))).toBe(true);
    for (const p of await content.getProjects())
      expect(existsSync(path.join(PUBLIC, projectOgImage(p.slug)))).toBe(true);
  });
});

// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LegalDocument } from "@/components/sections/legal/legal-document";
import { NotFoundMessage } from "@/components/sections/not-found/not-found-message";
import { privacyPage, termsPage } from "@/copy/legal";

vi.mock("next/link", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ href, ...props }: { href: string }) =>
      createElement("a", { href, ...props }),
  };
});
vi.mock("next/image", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ src, alt }: { src: string; alt: string }) =>
      createElement("img", { src, alt }),
  };
});

// jsdom has no matchMedia; the contents scroll-spy only reads `matches`.
window.matchMedia ??= ((query: string) =>
  ({
    matches: false,
    media: query,
  }) as MediaQueryList) as typeof window.matchMedia;

afterEach(cleanup);

describe("legal copy", () => {
  it.each([termsPage, privacyPage])(
    "$title has 7 numbered sections with unique anchors",
    (page) => {
      expect(page.sections).toHaveLength(7);
      page.sections.forEach((s, i) =>
        expect(s.heading.startsWith(`${i + 1}. `)).toBe(true),
      );
      const ids = page.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach((id) => expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/));
    },
  );
});

describe("LegalDocument", () => {
  it("marks the current tab and links to the other page", () => {
    render(<LegalDocument page={termsPage} email="hello@landon.co" />);
    const tabs = screen.getByRole("navigation", { name: "Legal" });
    const terms = within(tabs).getByRole("link", { name: "Terms" });
    const privacy = within(tabs).getByRole("link", { name: "Privacy" });
    expect(terms.getAttribute("aria-current")).toBe("page");
    expect(privacy.getAttribute("href")).toBe("/privacy");
    expect(privacy.getAttribute("aria-current")).toBeNull();
  });

  it("titles the page and links every contents entry to its section", () => {
    const { container } = render(
      <LegalDocument page={privacyPage} email="hello@landon.co" />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Privacy policy" }),
    ).toBeTruthy();
    const contents = screen.getAllByRole("navigation", {
      name: "On this page",
    });
    for (const nav of contents) {
      const links = within(nav).getAllByRole("link");
      expect(links).toHaveLength(7);
      links.forEach((link, i) => {
        const id = privacyPage.sections[i].id;
        expect(link.getAttribute("href")).toBe(`#${id}`);
        expect(container.querySelector(`#${id}`)).not.toBeNull();
      });
    }
  });

  it.each([termsPage, privacyPage])(
    "$title links the studio email from the contact details",
    async (page) => {
      const { content } = await import("@/content");
      const { email } = await content.getContact();
      expect(email).toBe("hello@landon.co");
      render(<LegalDocument page={page} email={email} />);
      expect(
        screen.getByRole("link", { name: email }).getAttribute("href"),
      ).toBe(`mailto:${email}`);
    },
  );
});

describe("NotFoundMessage", () => {
  it("says the page isn't here and offers the homepage and projects", () => {
    render(<NotFoundMessage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "This page isn’t here." }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Go to the homepage" })
        .getAttribute("href"),
    ).toBe("/");
    expect(
      screen
        .getByRole("link", { name: "See all projects" })
        .getAttribute("href"),
    ).toBe("/projects");
  });
});

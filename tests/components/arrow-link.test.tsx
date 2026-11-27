// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ArrowLink } from "@/components/site/arrow-link";
import { Nav } from "@/components/site/nav";

// Outside Next, next/link is replaced by a plain <a>.
vi.mock("next/link", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ href, ...props }: { href: string }) =>
      createElement("a", { href, ...props }),
  };
});

afterEach(cleanup);

describe("ArrowLink", () => {
  it("kind='page' renders ↗ and links to the page", () => {
    render(
      <ArrowLink kind="page" href="/projects">
        View all projects
      </ArrowLink>,
    );
    const link = screen.getByRole("link", { name: /view all projects/i });
    expect(link.getAttribute("href")).toBe("/projects");
    expect(link.textContent).toContain("↗");
    expect(link.textContent).not.toContain("→");
  });

  it("kind='panel' renders → on a button that opens a panel", () => {
    render(<ArrowLink kind="panel">Learn more</ArrowLink>);
    const button = screen.getByRole("button", { name: /learn more/i });
    expect(button.textContent).toContain("→");
    expect(button.textContent).not.toContain("↗");
    expect(button.getAttribute("aria-haspopup")).toBe("dialog");
  });
});

describe("Nav", () => {
  // Nav is an async server component; outside Next it renders as plain async JSX.
  it("links Start a project to /contact", async () => {
    render(await Nav());
    const link = screen.getByRole("link", { name: "Start a project" });
    expect(link.getAttribute("href")).toBe("/contact");
  });
});

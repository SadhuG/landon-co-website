import { describe, expect, it } from "vitest";
import ProjectPage, {
  generateMetadata,
  generateStaticParams,
  instant,
} from "@/app/(site)/projects/[slug]/page";

const props = (slug: string) =>
  ({ params: Promise.resolve({ slug }) }) as PageProps<"/projects/[slug]">;

/** next/navigation's notFound() throws an error with this digest. */
const isNotFound = (e: unknown) =>
  String((e as { digest?: string })?.digest).includes("404");

describe("/projects/[slug]", () => {
  it("may wait for its content, so rebuilds after a publish don't fail", () => {
    // Without this, every project page answered 500 after the publish
    // webhook dropped the saved pages (see the comment on `instant`).
    expect(instant).toBe(false);
  });

  it("prerenders all 12 live projects and nothing retired", async () => {
    const params = await generateStaticParams();
    expect(params).toHaveLength(12);
    expect(params).toContainEqual({ slug: "kiln-co-cafe" });
    expect(params).not.toContainEqual({ slug: "neem-row-house" });
  });

  it.each(["neem-row-house", "lakeview-duplex", "not-a-project"])(
    "sends %s to the 404 page",
    async (slug) => {
      const error = await ProjectPage(props(slug)).then(
        () => null,
        (e: unknown) => e,
      );
      expect(isNotFound(error)).toBe(true);
    },
  );

  it("renders a live project", async () => {
    await expect(ProjectPage(props("villa-aranya"))).resolves.toBeTruthy();
  });

  it("titles the page with the project name", async () => {
    const meta = await generateMetadata(props("kiln-co-cafe"));
    expect(meta.title).toBe("Kiln & Co. Café · Landon & Co.");
  });
});

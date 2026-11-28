import { NextRequest } from "next/server";
import {
  getRewrittenUrl,
  isRewrite,
  unstable_doesMiddlewareMatch,
} from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import { config, NOT_FOUND_PATH, proxy } from "@/proxy";

const run = (path: string) => proxy(new NextRequest(`http://localhost${path}`));

describe("proxy: unknown project pages get a real 404", () => {
  it("runs only on project detail URLs", () => {
    expect(
      unstable_doesMiddlewareMatch({ config, url: "/projects/neem-row-house" }),
    ).toBe(true);
    expect(unstable_doesMiddlewareMatch({ config, url: "/projects" })).toBe(
      false,
    );
    expect(unstable_doesMiddlewareMatch({ config, url: "/studio" })).toBe(
      false,
    );
  });

  it.each(["/projects/neem-row-house", "/projects/not-a-project"])(
    "rewrites %s to the not-found route",
    async (path) => {
      const res = await run(path);
      expect(isRewrite(res)).toBe(true);
      expect(new URL(getRewrittenUrl(res)!).pathname).toBe(NOT_FOUND_PATH);
    },
  );

  it("passes live projects through", async () => {
    const res = await run("/projects/villa-aranya");
    expect(isRewrite(res)).toBe(false);
  });
});

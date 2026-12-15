import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/* Sanity's signature check is next-sanity's job; here it is replaced so the
   tests decide whether a message counts as genuinely from Sanity. */
const parseBody = vi.fn();
vi.mock("next-sanity/webhook", () => ({ parseBody }));

const revalidateTag = vi.fn();
vi.mock("next/cache", () => ({ revalidateTag }));

async function post() {
  const { POST } = await import("@/app/api/revalidate/route");
  return POST(
    new NextRequest("http://localhost/api/revalidate", {
      method: "POST",
      body: JSON.stringify({ _type: "project", _id: "p1" }),
    }),
  );
}

beforeEach(() => {
  vi.resetModules();
  parseBody.mockReset();
  revalidateTag.mockReset();
  vi.stubEnv("SANITY_REVALIDATE_SECRET", "shh");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("publish signal (/api/revalidate)", () => {
  it("refuses everything when the site has no shared secret set", async () => {
    vi.stubEnv("SANITY_REVALIDATE_SECRET", "");
    const res = await post();
    expect(res.status).toBe(500);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("refuses a message that is not signed by Sanity", async () => {
    parseBody.mockResolvedValue({ isValidSignature: false, body: {} });
    const res = await post();
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("refuses a message with no signature at all", async () => {
    parseBody.mockResolvedValue({ isValidSignature: null, body: null });
    const res = await post();
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("checks the signature with the shared secret", async () => {
    parseBody.mockResolvedValue({ isValidSignature: true, body: {} });
    await post();
    expect(parseBody.mock.calls[0][1]).toBe("shh");
  });

  it("drops saved pages immediately (no old copy served once more)", async () => {
    parseBody.mockResolvedValue({ isValidSignature: true, body: {} });
    const res = await post();
    expect(res.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("sanity", { expire: 0 });
    expect(await res.json()).toMatchObject({ revalidated: true });
  });
});

import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/* Sanity's signature check is next-sanity's job; here it is replaced so the
   tests decide whether a message counts as genuinely from Sanity. */
const parseBody = vi.fn();
vi.mock("next-sanity/webhook", () => ({ parseBody }));

const revalidateTag = vi.fn();
vi.mock("next/cache", () => ({ revalidateTag }));

const fetchMock = vi.fn();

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
  fetchMock.mockReset();
  fetchMock.mockResolvedValue(Response.json({ success: true }));
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("SANITY_REVALIDATE_SECRET", "shh");
  vi.stubEnv("CLOUDFLARE_ZONE_ID", "zone-1");
  vi.stubEnv("CLOUDFLARE_API_TOKEN", "cf-token");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("publish signal (/api/revalidate)", () => {
  it("refuses everything when the site has no shared secret set", async () => {
    vi.stubEnv("SANITY_REVALIDATE_SECRET", "");
    const res = await post();
    expect(res.status).toBe(500);
    expect(revalidateTag).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuses a message that is not signed by Sanity", async () => {
    parseBody.mockResolvedValue({ isValidSignature: false, body: {} });
    const res = await post();
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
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
  });

  it("then clears Cloudflare's copies", async () => {
    parseBody.mockResolvedValue({ isValidSignature: true, body: {} });
    const res = await post();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://api.cloudflare.com/client/v4/zones/zone-1/purge_cache",
    );
    expect(init.method).toBe("POST");
    expect(init.headers.Authorization).toBe("Bearer cf-token");
    expect(JSON.parse(init.body)).toEqual({ purge_everything: true });
    expect(await res.json()).toMatchObject({
      revalidated: true,
      cloudflare: "purged",
    });
    // Site pages are dropped before Cloudflare is cleared, so Cloudflare's
    // next fetch gets the new page.
    expect(revalidateTag.mock.invocationCallOrder[0]).toBeLessThan(
      fetchMock.mock.invocationCallOrder[0],
    );
  });

  it("skips Cloudflare when it is not set up (local, previews)", async () => {
    vi.stubEnv("CLOUDFLARE_ZONE_ID", "");
    parseBody.mockResolvedValue({ isValidSignature: true, body: {} });
    const res = await post();
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await res.json()).toMatchObject({ cloudflare: "not configured" });
  });

  it("reports a failed Cloudflare clear so Sanity retries", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ success: false }, { status: 403 }),
    );
    parseBody.mockResolvedValue({ isValidSignature: true, body: {} });
    const res = await post();
    expect(revalidateTag).toHaveBeenCalled();
    expect(res.status).toBe(502);
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { sendEnquiry } from "@/app/(site)/contact/actions";
import { ENQUIRY_ERRORS, readEnquiry } from "@/lib/enquiry";

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [k, v] of Object.entries(values)) data.set(k, v);
  return data;
};

const valid = {
  name: "Asha Kulkarni",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  service: "Architecture",
  message: "A two-storey house on a 3,000 sq ft plot in Baner.",
};

afterEach(() => vi.restoreAllMocks());

describe("readEnquiry", () => {
  it("reads the five fields and ignores anything else", () => {
    const data = form({ ...valid, extra: "x" });
    expect(readEnquiry(data)).toEqual(valid);
  });

  it("turns missing fields and files into empty strings", () => {
    const data = new FormData();
    data.set("name", new Blob(["x"]));
    expect(readEnquiry(data)).toEqual({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  });
});

describe("sendEnquiry (server action)", () => {
  it("rejects an empty form with the name, email and message errors", async () => {
    const result = await sendEnquiry(form({}));
    expect(result).toEqual({
      ok: false,
      errors: {
        name: ENQUIRY_ERRORS.name,
        email: ENQUIRY_ERRORS.email,
        message: ENQUIRY_ERRORS.message,
      },
    });
  });

  it("rejects a bad email with Figma's message only", async () => {
    const result = await sendEnquiry(form({ ...valid, email: "asha@" }));
    expect(result).toEqual({
      ok: false,
      errors: { email: "Add your email so we can reply." },
    });
  });

  it("accepts a valid enquiry without echoing it back", async () => {
    const result = await sendEnquiry(form(valid));
    expect(result).toEqual({ ok: true, errors: {} });
    expect(JSON.stringify(result)).not.toContain("asha");
  });

  it("never logs what the visitor typed", async () => {
    const spies = (["log", "info", "warn", "error", "debug"] as const).map(
      (m) => vi.spyOn(console, m).mockImplementation(() => {}),
    );
    await sendEnquiry(form(valid));
    await sendEnquiry(form({ ...valid, email: "bad" }));
    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });
});

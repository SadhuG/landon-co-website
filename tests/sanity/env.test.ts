import { describe, expect, it } from "vitest";
import { assertValue } from "@/sanity/env";

describe("assertValue", () => {
  it("returns the value when it is set", () => {
    expect(assertValue("abc", "x")).toBe("abc");
  });

  it("throws the given message when the value is missing", () => {
    expect(() =>
      assertValue(undefined, "Missing NEXT_PUBLIC_SANITY_PROJECT_ID"),
    ).toThrowError(new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID"));
  });
});

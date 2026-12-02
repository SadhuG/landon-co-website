import { describe, expect, it } from "vitest";
import {
  PROJECT_CODE,
  checkPickCount,
  checkProjectCode,
  checkUniquePicks,
  toSlug,
} from "@/sanity/validation";

const ref = (id: string) => ({ _ref: id });

describe("checkProjectCode", () => {
  it("accepts P, an em dash and three digits", () => {
    expect(checkProjectCode("P—021")).toBe(true);
    expect(PROJECT_CODE.test("P—021")).toBe(true);
  });

  it("asks for an em dash when a hyphen is typed", () => {
    expect(checkProjectCode("P-021")).toBe("Use an em dash: P—021");
  });

  it("explains the format for anything else", () => {
    expect(checkProjectCode("P—21")).toBe(
      "A project code is P, an em dash and three digits, like P—021",
    );
  });

  it("asks for a code when it is empty", () => {
    expect(checkProjectCode(undefined)).toBe(
      "Add the project code, like P—021",
    );
  });
});

describe("checkPickCount", () => {
  it("needs exactly 4 featured projects", () => {
    expect(checkPickCount([ref("a"), ref("b"), ref("c")], 4, 4)).toBe(
      "Pick exactly 4 projects (3 picked)",
    );
  });

  it("needs between 3 and 8 recent projects", () => {
    expect(checkPickCount([ref("a"), ref("b")], 3, 8)).toBe(
      "Pick between 3 and 8 projects (2 picked)",
    );
  });

  it("accepts a count in range", () => {
    expect(checkPickCount([ref("a"), ref("b"), ref("c"), ref("d")], 4, 4)).toBe(
      true,
    );
    expect(checkPickCount([ref("a"), ref("b"), ref("c")], 3, 8)).toBe(true);
  });

  it("counts an empty list as 0", () => {
    expect(checkPickCount(undefined, 3, 8)).toBe(
      "Pick between 3 and 8 projects (0 picked)",
    );
  });
});

describe("checkUniquePicks", () => {
  it("blocks the same project twice", () => {
    expect(checkUniquePicks([ref("p1"), ref("p1")])).toBe(
      "Each project can only appear once in this list",
    );
  });

  it("accepts different projects and an empty list", () => {
    expect(checkUniquePicks([ref("p1"), ref("p2")])).toBe(true);
    expect(checkUniquePicks(undefined)).toBe(true);
  });
});

describe("toSlug", () => {
  it("is the site's slug function", () => {
    expect(toSlug("Kiln & Co. Café")).toBe("kiln-co-cafe");
  });
});

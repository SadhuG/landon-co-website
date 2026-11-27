import { describe, expect, it } from "vitest";
import { toSlug } from "@/lib/slug";

describe("toSlug", () => {
  it("drops ampersands, dots and accents", () => {
    expect(toSlug("Kiln & Co. Café")).toBe("kiln-co-cafe");
  });

  it("trims and collapses spaces", () => {
    expect(toSlug("  Villa  Aranya ")).toBe("villa-aranya");
  });

  it("removes apostrophes instead of splitting on them", () => {
    expect(toSlug("Joseph D’Souza")).toBe("joseph-dsouza");
    expect(toSlug("The Linen Room")).toBe("the-linen-room");
  });
});

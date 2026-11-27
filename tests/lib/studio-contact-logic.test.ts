import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { contactPage } from "@/copy/contact";
import { contactFacts, studioFacts } from "@/lib/studio-contact";

describe("contactFacts", () => {
  it("lists Call, WhatsApp, Mail, Studio hours and Careers with tappable links", async () => {
    const rows = contactFacts(await content.getContact());
    expect(rows).toEqual([
      { label: "Call", value: "+91 20 4120 7700", href: "tel:+912041207700" },
      {
        label: "WhatsApp",
        value: "+91 98220 77001",
        href: "https://wa.me/919822077001",
        external: true,
      },
      {
        label: "Mail",
        value: "hello@landon.co",
        href: "mailto:hello@landon.co",
      },
      { label: "Studio hours", value: "Mon–Sat, 10am–6pm" },
      {
        label: "Careers",
        value: "careers@landon.co",
        href: "mailto:careers@landon.co",
      },
    ]);
  });
});

describe("studioFacts", () => {
  it("lists Founded, Team, Handed over and Studio from the content layer", async () => {
    expect(studioFacts(await content.getStudio())).toEqual([
      { label: "Founded", value: "2011" },
      { label: "Team", value: "18 people" },
      { label: "Handed over", value: "60+ projects" },
      { label: "Studio", value: "Pune, Maharashtra" },
    ]);
  });
});

describe("Contact · Sent copy", () => {
  it("fills in studio hours and the phone number from the content layer", async () => {
    const contact = await content.getContact();
    expect(contactPage.sent.reply(contact.hours)).toBe(
      "We reply within a few hours during studio hours, Mon–Sat, 10am–6pm. A copy of your note is on its way to your inbox.",
    );
    expect(contactPage.sent.urgent(contact.phone)).toBe(
      "If it’s urgent, call +91 20 4120 7700.",
    );
  });
});

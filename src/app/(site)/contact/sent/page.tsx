import type { Metadata } from "next";
import { ContactPageSections } from "@/components/sections/contact/contact-page";
import { content } from "@/content";
import { contactPage } from "@/copy/contact";
import { brand } from "@/copy/shell";

export const metadata: Metadata = {
  title: `${contactPage.sent.title} · ${brand.name}`,
  robots: { index: false },
};

/**
 * Contact · Sent (Figma 186:12395 / 186:13257): where every Send enquiry
 * goes in the prototype, so it is its own page rather than an in-place state.
 */
export default async function ContactSentPage() {
  "use cache";
  const contact = await content.getContact();
  return <ContactPageSections contact={contact} sent />;
}

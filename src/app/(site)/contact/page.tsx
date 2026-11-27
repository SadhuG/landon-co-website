import type { Metadata } from "next";
import { ContactPageSections } from "@/components/sections/contact/contact-page";
import { content } from "@/content";
import { contactPage } from "@/copy/contact";
import { brand } from "@/copy/shell";

export const metadata: Metadata = {
  title: `${contactPage.title} · ${brand.name}`,
  description: contactPage.intro,
};

/** Contact (Figma Contact · Desktop · Design 186:12470, Mobile 186:13318). */
export default async function ContactPage() {
  "use cache";
  const contact = await content.getContact();
  return <ContactPageSections contact={contact} />;
}

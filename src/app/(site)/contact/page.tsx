import type { Metadata } from "next";
import { ContactPageSections } from "@/components/sections/contact/contact-page";
import { content } from "@/content";
import { contactPage } from "@/copy/contact";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: contactPage.title,
  description: contactPage.intro,
  path: "/contact",
});

/** Contact (Figma Contact · Desktop · Design 186:12470, Mobile 186:13318). */
export default async function ContactPage() {
  "use cache";
  const contact = await content.getContact();
  return <ContactPageSections contact={contact} />;
}

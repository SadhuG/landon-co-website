import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/legal-document";
import { content } from "@/content";
import { privacyPage } from "@/copy/legal";
import { metaCopy } from "@/copy/meta";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: privacyPage.title,
  description: metaCopy.privacy,
  path: "/privacy",
});

/** Privacy policy (Figma Legal · Privacy · Desktop · Design 186:12342, Mobile 186:13201). */
export default async function PrivacyPage() {
  "use cache";
  const contact = await content.getContact();
  return <LegalDocument page={privacyPage} email={contact.email} />;
}

import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/legal-document";
import { privacyPage } from "@/copy/legal";
import { metaCopy } from "@/copy/meta";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: privacyPage.title,
  description: metaCopy.privacy,
  path: "/privacy",
});

/** Privacy policy (Figma Legal · Privacy · Desktop · Design 186:12342, Mobile 186:13201). */
export default function PrivacyPage() {
  return <LegalDocument page={privacyPage} />;
}

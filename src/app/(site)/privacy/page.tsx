import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/legal-document";
import { privacyPage } from "@/copy/legal";
import { brand } from "@/copy/shell";

export const metadata: Metadata = {
  title: `${privacyPage.title} · ${brand.name}`,
};

/** Privacy policy (Figma Legal · Privacy · Desktop · Design 186:12342, Mobile 186:13201). */
export default function PrivacyPage() {
  return <LegalDocument page={privacyPage} />;
}

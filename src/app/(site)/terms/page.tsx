import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/legal-document";
import { termsPage } from "@/copy/legal";
import { brand } from "@/copy/shell";

export const metadata: Metadata = {
  title: `${termsPage.title} · ${brand.name}`,
};

/** Terms of use (Figma Legal · Terms · Desktop · Design 186:12289, Mobile 186:13145). */
export default function TermsPage() {
  return <LegalDocument page={termsPage} />;
}

import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/legal-document";
import { content } from "@/content";
import { termsPage } from "@/copy/legal";
import { metaCopy } from "@/copy/meta";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: termsPage.title,
  description: metaCopy.terms,
  path: "/terms",
});

/** Terms of use (Figma Legal · Terms · Desktop · Design 186:12289, Mobile 186:13145). */
export default async function TermsPage() {
  "use cache";
  const contact = await content.getContact();
  return <LegalDocument page={termsPage} email={contact.email} />;
}

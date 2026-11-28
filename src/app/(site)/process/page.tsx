import type { Metadata } from "next";
import { Faq } from "@/components/sections/process/faq";
import { ProcessPanels } from "@/components/sections/process/process-panels";
import { ProcessStepSection } from "@/components/sections/process/process-step";
import { ContactCta } from "@/components/site/contact-cta";
import { IntroPageHeader } from "@/components/site/intro-page-header";
import { content } from "@/content";
import { processPage, processSteps } from "@/copy/process";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: processPage.title,
  description: processPage.intro,
  path: "/process",
});

/** Process (Figma Process · Desktop · Design 186:12749, Mobile 186:13592). */
export default async function ProcessPage() {
  "use cache";
  const contact = await content.getContact();

  return (
    <>
      <IntroPageHeader title={processPage.title} intro={processPage.intro} />
      <div aria-label={processPage.stepsLabel} role="region">
        {processSteps.map((s, i) => (
          <ProcessStepSection key={s.id} steps={processSteps} index={i} />
        ))}
      </div>
      <Faq />
      <ContactCta contact={contact} variant="page" />
      <ProcessPanels />
    </>
  );
}

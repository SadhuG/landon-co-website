import type { Metadata } from "next";
import { Careers } from "@/components/sections/studio/careers";
import { HowWeWork } from "@/components/sections/studio/how-we-work";
import { StudioPhoto } from "@/components/sections/studio/studio-photo";
import { Team } from "@/components/sections/studio/team";
import { ContactCta } from "@/components/site/contact-cta";
import { FactPageHeader } from "@/components/site/fact-page-header";
import { content } from "@/content";
import { studioPage } from "@/copy/studio";
import { studioFacts } from "@/lib/studio-contact";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: studioPage.title,
  description: studioPage.intro,
  path: "/studio",
});

/** Studio (Figma Studio · Desktop · Design 186:12536, Mobile 186:13382). */
export default async function StudioPage() {
  "use cache";
  const [studio, contact] = await Promise.all([
    content.getStudio(),
    content.getContact(),
  ]);

  return (
    <>
      <FactPageHeader
        title={studioPage.title}
        intro={studioPage.intro}
        facts={studioFacts(studio)}
      />
      <StudioPhoto />
      <HowWeWork />
      <Team people={studio.people} />
      <Careers email={contact.careers} />
      <ContactCta contact={contact} variant="page" />
    </>
  );
}

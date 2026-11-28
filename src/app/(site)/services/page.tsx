import type { Metadata } from "next";
import { Compare } from "@/components/sections/services/compare";
import { ServiceJumpLinks } from "@/components/sections/services/jump-links";
import { ServiceBlock } from "@/components/sections/services/service-block";
import { ContactCta } from "@/components/site/contact-cta";
import { IntroPageHeader } from "@/components/site/intro-page-header";
import { content } from "@/content";
import { servicesPage, services } from "@/copy/services";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: servicesPage.title,
  description: servicesPage.intro,
  path: "/services",
});

/** Services (Figma Services · Desktop · Design 186:12893, Mobile 186:13743). */
export default async function ServicesPage() {
  "use cache";
  const contact = await content.getContact();

  return (
    <>
      <IntroPageHeader title={servicesPage.title} intro={servicesPage.intro}>
        <ServiceJumpLinks services={services} />
      </IntroPageHeader>
      {services.map((s, i) => (
        <ServiceBlock key={s.id} service={s} first={i === 0} />
      ))}
      <Compare services={services} />
      <ContactCta contact={contact} variant="page" />
    </>
  );
}

import { FactPageHeader } from "@/components/site/fact-page-header";
import type { ContactDetails } from "@/content";
import { contactPage } from "@/copy/contact";
import { contactFacts } from "@/lib/studio-contact";
import { SendNote } from "./send-note";
import { VisitStudio } from "./visit-studio";
import { WhatHappensNext } from "./what-happens-next";

/** Contact and Contact · Sent share everything but the form/thanks block. */
export function ContactPageSections({
  contact,
  sent = false,
}: {
  contact: ContactDetails;
  sent?: boolean;
}) {
  return (
    <>
      <FactPageHeader
        title={contactPage.title}
        intro={contactPage.intro}
        facts={contactFacts(contact)}
      />
      <SendNote contact={contact} sent={sent} />
      <WhatHappensNext />
      <VisitStudio contact={contact} />
    </>
  );
}

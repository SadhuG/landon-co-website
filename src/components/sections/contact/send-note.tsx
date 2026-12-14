import { ArrowLink } from "@/components/site/arrow-link";
import { Container } from "@/components/site/container";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { TitleText } from "@/components/site/linked-title";
import type { ContactDetails } from "@/content";
import { contactPage } from "@/copy/contact";

const copy = contactPage;

/**
 * "Send a note" (Figma 186:12491 / 186:13338): the note (Heading 1 title,
 * 24 gap, Body Large Stone; mobile Mobile/Heading 1, 16 gap) left at 600,
 * the enquiry form right at 600, 80 apart; mobile stacked 48 apart. On
 * Contact · Sent (186:12416 / 186:13277) the form is replaced by the thanks
 * block: Heading 2 (Mobile/Heading 2), reply note, urgent line and "Send
 * another note" (link style, no arrow) back to /contact, 20 apart. Below
 * them, past an Ink 15% line, a small note that this is a portfolio demo
 * and nothing was sent (not in Figma).
 */
export function SendNote({
  contact,
  sent = false,
}: {
  contact: ContactDetails;
  sent?: boolean;
}) {
  return (
    <Container
      as="section"
      aria-labelledby="note-title"
      className="flex flex-col gap-12 pb-section-mobile lg:flex-row lg:gap-20 lg:pb-section"
    >
      <div className="flex min-w-0 flex-col gap-4 lg:w-[600px] lg:gap-6">
        <h2 id="note-title" className="text-m-h1 font-normal lg:text-h1">
          <TitleText parts={copy.note.title} />
        </h2>
        <p className="text-body-lg text-stone">{copy.note.text}</p>
      </div>
      {sent ? (
        <div className="flex min-w-0 flex-col items-start gap-5 lg:w-[600px]">
          <h2 className="text-m-h2 lg:text-h2">{copy.sent.title}</h2>
          <p className="text-body-lg text-stone">
            {copy.sent.reply(contact.hours)}
          </p>
          <p className="text-body">{copy.sent.urgent(contact.phone)}</p>
          <ArrowLink kind="page" href={copy.sent.again.href} arrow={false}>
            {copy.sent.again.label}
          </ArrowLink>
          <p className="mt-5 w-full border-t border-ink-15 pt-5 text-small text-stone">
            {copy.sent.demo}
          </p>
        </div>
      ) : (
        <EnquiryForm className="min-w-0 lg:w-[600px]" />
      )}
    </Container>
  );
}

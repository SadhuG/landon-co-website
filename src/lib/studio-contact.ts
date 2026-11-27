/** Fact-table rows for the Studio and Contact page headers. */
import type { ContactDetails, Studio } from "@/content";
import { contactPage } from "@/copy/contact";
import { studioPage } from "@/copy/studio";
import { mailHref, telHref, whatsappHref } from "./contact-links";

export type FactRow = {
  label: string;
  value: string;
  href?: string;
  /** Opens outside the site (WhatsApp). */
  external?: boolean;
};

export function studioFacts(studio: Studio): FactRow[] {
  const l = studioPage.facts;
  return [
    { label: l.founded, value: studio.founded },
    { label: l.team, value: studio.teamSize },
    { label: l.handedOver, value: studio.handedOver },
    { label: l.city, value: studio.city },
  ];
}

export function contactFacts(contact: ContactDetails): FactRow[] {
  const l = contactPage.facts;
  return [
    { label: l.call, value: contact.phone, href: telHref(contact.phone) },
    {
      label: l.whatsapp,
      value: contact.whatsapp,
      href: whatsappHref(contact.whatsapp),
      external: true,
    },
    { label: l.mail, value: contact.email, href: mailHref(contact.email) },
    { label: l.hours, value: contact.hours },
    {
      label: l.careers,
      value: contact.careers,
      href: mailHref(contact.careers),
    },
  ];
}

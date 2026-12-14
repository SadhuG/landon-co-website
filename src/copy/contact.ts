/**
 * Contact page copy, verbatim from Figma "L&Co v4" (Contact · Desktop ·
 * Design 186:12470 / Mobile 186:13318, Contact · Sent 186:12395 / 186:13257).
 * Phone numbers, emails, hours and the address come from the content layer.
 * Form labels and errors live in copy/contact-cta.ts and lib/enquiry.ts.
 */
import type { LineColumnItem } from "@/components/site/line-columns";
import { br, type TitlePart } from "./title";

export const contactPage = {
  title: "Contact",
  intro:
    "Tell us about your site, the size and when you’d like to start. During studio hours we reply within a few hours, by email or a call, whichever you prefer.",
  facts: {
    call: "Call",
    whatsapp: "WhatsApp",
    mail: "Mail",
    hours: "Studio hours",
    careers: "Careers",
  },
  note: {
    title: ["Start with", br(), "a short note."] satisfies TitlePart[],
    text: "Tell us what you have: a plot, a flat, an office floor or a shop. Rough sizes and dates are fine. Drawings or photos can come later.",
  },
  sent: {
    title: "Thanks, we have your note.",
    reply: (hours: string) =>
      `We reply within a few hours during studio hours, ${hours}. A copy of your note is on its way to your inbox.`,
    urgent: (phone: string) => `If it’s urgent, call ${phone}.`,
    /** Figma: Send another note → Contact. */
    again: { label: "Send another note", href: "/contact" },
    /** Not in Figma: the site is a portfolio piece and the form delivers nothing. */
    demo: "This site is a portfolio project. Landon & Co. is a fictional studio, so the form checks your note but doesn’t send it anywhere.",
  },
  next: {
    title: ["What happens", br(), "after you write."] satisfies TitlePart[],
    steps: [
      {
        number: "01",
        title: "We reply",
        text: "Within a few hours during studio hours, by email or a call, whichever you asked for.",
      },
      {
        number: "02",
        title: "A first call",
        text: "About the site, what you need from the space, and a rough budget.",
      },
      {
        number: "03",
        title: "A visit to your site",
        text: "We walk it with you. It is the first of the five steps in how we work.",
        link: { label: "See the five steps", href: "/process" },
      },
    ] satisfies LineColumnItem[],
  },
  visit: {
    title: [
      "Come and see",
      br(),
      "the drawings in person.",
    ] satisfies TitlePart[],
    note: "Visits are by appointment, so the person running your project is there to meet you.",
    /** Placeholder until there's a real studio: opens Pune, not a business search. */
    directions: {
      label: "Get directions",
      href: "https://www.google.com/maps/place/Pune,+Maharashtra",
    },
  },
};

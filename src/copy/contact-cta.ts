/**
 * Contact block copy (shared by the homepage and site pages), verbatim from
 * Figma "L&Co v4": CTA v3 on the homepage (175:7425), CTA v1 "Contact + form"
 * on site pages (e.g. 186:12743), Mobile / CTA on both.
 */
import { br, type TitlePart } from "./title";

export const contactCta = {
  /** Homepage title, and site pages on mobile (Mobile / CTA). */
  title: [
    "Tell us about",
    br("lg"),
    "your site and when",
    br("lg"),
    "you’d like to start.",
  ] satisfies TitlePart[],
  /** Site pages on desktop (CTA v1 · Contact + form). */
  pageTitle: "Contact",
  call: "Call",
  whatsapp: "WhatsApp",
  mail: "Mail",
  address: "Address",
  more: { label: "Studio hours and what happens next", href: "/contact" },
};

export const enquiryForm = {
  name: { label: "Name", placeholder: "Your full name" },
  email: { label: "Email", placeholder: "you@example.com" },
  phone: { label: "Phone number", placeholder: "+91 98765 43210" },
  service: {
    label: "Service",
    placeholder: "Choose a service",
    options: ["Architecture", "Interior", "Construction", "Turn-key"],
  },
  message: {
    label: "Message",
    placeholder:
      "Tell us about the site, the size and when you’d like to start.",
  },
  submit: "Send enquiry",
  sending: "Sending…",
  /** Figma prototype: every Send enquiry goes to Contact · Sent (phase 06). */
  sentHref: "/contact/sent",
};

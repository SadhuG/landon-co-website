/**
 * Contact block copy (the same on the homepage and site pages), verbatim from
 * Figma "L&Co v4": CTA v3 · Contact + form + image below (desktop) and
 * Mobile / CTA.
 */
import { br, type TitlePart } from "./title";

export const contactCta = {
  title: [
    "Tell us about",
    br("lg"),
    "your site and when",
    br("lg"),
    "you’d like to start.",
  ] satisfies TitlePart[],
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
  /** Figma prototype: every Send enquiry goes to Contact · Sent. */
  sentHref: "/contact/sent",
};

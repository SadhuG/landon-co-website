import { addButtonLabel } from "../components/addButtonLabel";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { defineArrayMember, defineField, defineType } from "sanity";

const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** How to reach the studio: the contact block on every page, the footer and the Contact page. */
export const contactDetails = defineType({
  name: "contactDetails",
  title: "Contact details",
  type: "document",
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: "address",
      title: "Address",
      type: "array",
      description:
        "One line per row, as it should be printed. Shown in the contact block at the foot of every page and on the Contact page.",
      of: [defineArrayMember({ type: "string" })],
      components: { input: addButtonLabel("Add line") },
      validation: (rule) => rule.min(1).error("Add the studio's address"),
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      description:
        "With the country code, like “+91 20 4120 7700”. Shown in the nav, the footer and the contact block; tapping it calls.",
      validation: (rule) => rule.required().error("Add the phone number"),
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      description:
        "With the country code. Shown in the footer and the contact block; tapping it opens a WhatsApp chat.",
      validation: (rule) => rule.required().error("Add the WhatsApp number"),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      description:
        "Where enquiries go. Shown in the footer, the contact block, and the Terms and Privacy pages.",
      validation: (rule) => [
        rule.required().error("Add the studio email"),
        rule
          .regex(emailRule, { name: "email" })
          .error("This doesn't look like an email address"),
      ],
    }),
    defineField({
      name: "careers",
      title: "Careers email",
      type: "string",
      description:
        "Where job applications go. Shown in the Careers block on the Studio page.",
      validation: (rule) => [
        rule.required().error("Add the careers email"),
        rule
          .regex(emailRule, { name: "email" })
          .error("This doesn't look like an email address"),
      ],
    }),
    defineField({
      name: "hours",
      title: "Opening hours",
      type: "string",
      description:
        "Like “Mon–Sat, 10am–6pm”. Shown on the Contact page, and in the note people see after sending a message.",
      validation: (rule) => rule.required().error("Add the opening hours"),
    }),
  ],
  preview: { prepare: () => ({ title: "Contact details" }) },
});

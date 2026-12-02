import { addButtonLabel } from "../components/addButtonLabel";
import { orderRankField } from "@sanity/orderable-document-list";
import { ProjectsIcon } from "@sanity/icons/Projects";
import { defineArrayMember, defineField, defineType } from "sanity";
import { checkProjectCode, toSlug } from "../validation";

/** One project: its card, its case-study page and its facts. */
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: ProjectsIcon,
  groups: [
    { name: "card", title: "Card", default: true },
    { name: "caseStudy", title: "Case study" },
    { name: "details", title: "Details" },
  ],
  fields: [
    // Card
    defineField({
      name: "name",
      title: "Project name",
      type: "string",
      group: "card",
      description:
        "Shown on the project card and as the big title on the project page.",
      validation: (rule) => rule.required().error("Add the project name"),
    }),
    defineField({
      name: "code",
      title: "Project code",
      type: "string",
      group: "card",
      description:
        "Shown in Laterite above the name on cards and the project page. P, an em dash and three digits, like P—021.",
      placeholder: "P—021",
      validation: (rule) => rule.custom((code) => checkProjectCode(code)),
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      group: "card",
      description:
        "Decides which group the project sits in on the Projects page, and is shown beside the code.",
      options: {
        list: [
          { title: "Residential", value: "residential" },
          { title: "Commercial", value: "commercial" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      validation: (rule) =>
        rule.required().error("Choose Residential or Commercial"),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      group: "card",
      description:
        "City, then state, like “Pune, Maharashtra”. The city is shown beside the code on cards; the full location in the facts on the project page.",
      validation: (rule) => rule.required().error("Add the location"),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "card",
      description:
        "The year the project was handed over. Shown in the facts on the project page.",
      placeholder: "2025",
      validation: (rule) => [
        rule.required().error("Add the year"),
        rule
          .regex(/^\d{4}$/, { name: "year" })
          .error("Write the year as four digits, like 2025"),
      ],
    }),
    defineField({
      name: "oneLiner",
      title: "One-liner",
      type: "string",
      group: "card",
      description:
        "Shown as the lead line on the project card and under the title on the project page. One short sentence.",
      validation: (rule) => [
        rule.required().error("Add a one-liner"),
        rule.max(90).warning("Keep it short, so it fits on the card"),
      ],
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "imageWithAlt",
      group: "card",
      description:
        "Shown on the project card and across the top of the project page. Drag the circle to the most important part, so it stays in view when cropped.",
      validation: (rule) => rule.required().error("Add a main image"),
    }),

    // Case study
    defineField({
      name: "brief",
      title: "The brief",
      type: "text",
      rows: 4,
      group: "caseStudy",
      description:
        "What the client asked for. Shown under “The brief” on the project page.",
      validation: (rule) => rule.required().error("Add the brief"),
    }),
    defineField({
      name: "whatWeDid",
      title: "What we did",
      type: "text",
      rows: 4,
      group: "caseStudy",
      description:
        "How the studio answered the brief. Shown under “What we did” on the project page.",
      validation: (rule) => rule.required().error("Add what we did"),
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      group: "caseStudy",
      description:
        "Shown in the gallery on the project page, in this order. Drag to reorder.",
      of: [defineArrayMember({ type: "galleryItem" })],
      options: { layout: "grid" },
      components: { input: addButtonLabel("Add photo") },
      validation: (rule) => rule.min(1).error("Add at least one picture"),
    }),
    defineField({
      name: "drawings",
      title: "Drawings",
      type: "array",
      group: "caseStudy",
      description: "Shown in the Drawings band on the project page",
      of: [defineArrayMember({ type: "galleryItem" })],
      options: { layout: "grid" },
      components: {
        input: addButtonLabel("Add drawing", {
          max: 3,
          fullMessage: "The Drawings band holds 3",
        }),
      },
      validation: (rule) => rule.max(3).error("The Drawings band holds 3"),
    }),
    defineField({
      name: "quote",
      title: "Client quote",
      type: "text",
      rows: 3,
      group: "caseStudy",
      description:
        "Shown large in the gallery on the project page. Without quotation marks; the site adds them.",
    }),
    defineField({
      name: "client",
      title: "Client name and role",
      type: "string",
      group: "caseStudy",
      description:
        "Shown under the quote, like “Rohini and Sameer Gokhale, owners”.",
      validation: (rule) =>
        rule.custom((client, context) => {
          const quote = (context.document as { quote?: string } | undefined)
            ?.quote;
          return quote?.trim() && !client?.trim()
            ? "Add who said the quote"
            : true;
        }),
    }),

    // Details
    defineField({
      name: "size",
      title: "Size",
      type: "string",
      group: "details",
      description:
        "Built area, like “4,800 sq ft”. Shown in the facts on the project page.",
      validation: (rule) => rule.required().error("Add the size"),
    }),
    defineField({
      name: "services",
      title: "Services",
      type: "string",
      group: "details",
      description:
        "What the studio did, like “Turn-key” or “Architecture, Interiors”. Shown in the facts on the project page, each linking to the Services page. Separate several with commas.",
      validation: (rule) => rule.required().error("Add the services"),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "details",
      description:
        "The end of the project page's address: landon.co/projects/… Press Generate to make it from the name. Changing it breaks links people have saved.",
      options: {
        source: "name",
        slugify: (input: string) => toSlug(input),
      },
      validation: (rule) =>
        rule.required().error("Generate the web address from the name"),
    }),

    orderRankField({ type: "project", newItemPosition: "before" }),
  ],
  preview: {
    select: {
      title: "name",
      code: "code",
      location: "location",
      media: "mainImage",
    },
    prepare: ({ title, code, location, media }) => ({
      title: title || "New project",
      subtitle: [code, location].filter(Boolean).join(" · "),
      media,
    }),
  },
});

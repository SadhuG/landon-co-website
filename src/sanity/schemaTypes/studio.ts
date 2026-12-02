import { addButtonLabel } from "../components/addButtonLabel";
import { UsersIcon } from "@sanity/icons/Users";
import { defineArrayMember, defineField, defineType } from "sanity";

/** The studio's facts and team, shown on the Studio page. */
export const studio = defineType({
  name: "studio",
  title: "Studio",
  type: "document",
  icon: UsersIcon,
  fields: [
    defineField({
      name: "founded",
      title: "Founded",
      type: "string",
      description:
        "The year the studio started. Shown in the facts at the top of the Studio page.",
      placeholder: "2011",
      validation: (rule) =>
        rule.required().error("Add the year the studio started"),
    }),
    defineField({
      name: "teamSize",
      title: "Team size",
      type: "string",
      description:
        "How many people work at the studio, like “18 people”. Shown as “Team” in the facts at the top of the Studio page.",
      validation: (rule) => rule.required().error("Add the team size"),
    }),
    defineField({
      name: "handedOver",
      title: "Projects handed over",
      type: "string",
      description:
        "Like “60+ projects”. Shown in the facts at the top of the Studio page.",
      validation: (rule) =>
        rule.required().error("Add how many projects are handed over"),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      description:
        "Where the studio is, like “Pune, Maharashtra”. Shown in the facts at the top of the Studio page.",
      validation: (rule) => rule.required().error("Add the city"),
    }),
    defineField({
      name: "people",
      title: "Team members",
      type: "array",
      description:
        "The team grid on the Studio page, in this order. Drag to reorder.",
      of: [defineArrayMember({ type: "person" })],
      components: { input: addButtonLabel("Add team member") },
      validation: (rule) => rule.min(1).error("Add at least one person"),
    }),
  ],
  preview: { prepare: () => ({ title: "Studio" }) },
});

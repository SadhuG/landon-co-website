import { UserIcon } from "@sanity/icons/User";
import { defineField, defineType } from "sanity";

/** Someone in the team grid on the Studio page. */
export const person = defineType({
  name: "person",
  title: "Person",
  type: "object",
  icon: UserIcon,
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      description: "Shown under the portrait on the Studio page.",
      validation: (rule) => rule.required().error("Add the person's name"),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description:
        "Shown under the name on the Studio page, e.g. “Interior lead”.",
      validation: (rule) => rule.required().error("Add the person's role"),
    }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "imageWithAlt",
      description:
        "Shown in the team grid on the Studio page. Put the circle on the face, so it stays in view when cropped.",
      validation: (rule) => rule.required().error("Add a portrait"),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "portrait" },
  },
});

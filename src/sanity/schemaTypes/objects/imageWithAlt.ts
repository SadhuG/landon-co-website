import { defineField, defineType } from "sanity";

/** A photo with a focal point and alt text; used for every image on the site. */
export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description:
        "Describe the photo for people using screen readers. It isn't shown on the page; it's read aloud in place of the photo.",
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as { asset?: unknown } | undefined;
          if (!parent?.asset) return true;
          return alt?.trim()
            ? true
            : "Describe the photo for people using screen readers";
        }),
    }),
  ],
});

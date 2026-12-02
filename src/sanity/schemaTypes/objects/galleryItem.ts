import { ImageIcon } from "@sanity/icons/Image";
import { defineField, defineType } from "sanity";

/** A picture and the caption printed under it on the project page. */
export const galleryItem = defineType({
  name: "galleryItem",
  title: "Picture and caption",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "image",
      title: "Picture",
      type: "imageWithAlt",
      description:
        "Drag the circle to the most important part, so it stays in view when the picture is cropped.",
      validation: (rule) => rule.required().error("Add a picture"),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 2,
      description: "Printed under the picture on the project page.",
      validation: (rule) => rule.required().error("Add a caption"),
    }),
  ],
  preview: {
    select: { title: "caption", media: "image" },
    prepare: ({ title, media }) => ({
      title: title || "No caption yet",
      media,
    }),
  },
});

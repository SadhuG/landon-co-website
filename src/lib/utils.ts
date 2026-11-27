import { createCn } from "cn/config";

/**
 * Class merger that knows the brand type scale in globals.css, so
 * `text-h1` (a size) and `text-ink` (a colour) are both kept.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "h1",
            "h2",
            "h3",
            "body-lg",
            "body",
            "small",
            "label",
            "m-display",
            "m-h1",
            "m-h2",
            "m-h3",
            "arrow-h1",
            "arrow-m-h1",
            "arrow-h3",
            "arrow-m-h3",
          ],
        },
      ],
    },
  },
});

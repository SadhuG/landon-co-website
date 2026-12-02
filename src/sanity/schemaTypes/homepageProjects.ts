import { addButtonLabel } from "../components/addButtonLabel";
import { HomeIcon } from "@sanity/icons/Home";
import {
  defineArrayMember,
  defineField,
  defineType,
  type ReferenceRule,
} from "sanity";
import { apiVersion } from "../env";
import { checkPickCount, checkUniquePicks } from "../validation";

type Pick = { _ref: string };

/** Warns when a picked project has no published version, since the homepage skips it. */
const publishedProjectWarning = (rule: ReferenceRule) =>
  rule
    .custom(async (value: Pick | undefined, context) => {
      if (!value?._ref) return true;
      const client = context.getClient({ apiVersion });
      const published = await client.fetch<number>(
        "count(*[_id == $id])",
        { id: value._ref.replace(/^drafts\./, "") },
        { perspective: "published" },
      );
      return published > 0
        ? true
        : "This project isn't published, so it won't show on the homepage";
    })
    .warning();

/** A project pick that hides projects already in the same list. */
const projectPick = defineArrayMember({
  type: "reference",
  to: [{ type: "project" }],
  // Weak, so a picked project can still be deleted; the homepage then skips it.
  weak: true,
  options: {
    disableNew: true,
    filter: ({ parent }) => {
      const picked = ((parent as Pick[] | undefined) ?? [])
        .map((p) => p?._ref)
        .filter(Boolean);
      return { filter: "!(_id in $picked)", params: { picked } };
    },
  },
  validation: publishedProjectWarning,
});

/** Which projects the homepage shows, and in what order. */
export const homepageProjects = defineType({
  name: "homepageProjects",
  title: "Homepage projects",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "featured",
      title: "Hero and featured projects",
      type: "array",
      description:
        "Exactly 4. They are the slides at the top of the homepage and the four projects in the grid below, in this order. Drag to reorder.",
      of: [projectPick],
      components: {
        input: addButtonLabel("Add project", {
          max: 4,
          fullMessage: "The homepage shows 4 featured projects",
        }),
      },
      validation: (rule) =>
        rule.custom((refs: Pick[] | undefined) => {
          const count = checkPickCount(refs, 4, 4);
          return count === true ? checkUniquePicks(refs) : count;
        }),
    }),
    defineField({
      name: "recentWork",
      title: "Recent work",
      type: "array",
      description:
        "Between 3 and 8. Shown in the Recent work carousel near the end of the homepage, in this order. Drag to reorder.",
      of: [projectPick],
      components: {
        input: addButtonLabel("Add project", {
          max: 8,
          fullMessage: "The carousel holds up to 8 projects",
        }),
      },
      validation: (rule) =>
        rule.custom((refs: Pick[] | undefined) => {
          const count = checkPickCount(refs, 3, 8);
          return count === true ? checkUniquePicks(refs) : count;
        }),
    }),
  ],
  preview: { prepare: () => ({ title: "Homepage projects" }) },
});

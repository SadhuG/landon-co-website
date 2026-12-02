/**
 * The dashboard's Preview (Sanity Presentation tool): the real site beside
 * the form, showing unsaved edits and letting editors click text on the page
 * to open its field.
 *
 * - `mainDocuments`: which document a page edits when it is opened in the
 *   preview (the project on its case study, Studio on /studio…).
 * - `locations`: under each document, the pages it appears on, so an editor
 *   can jump to them ("Used on 2 pages").
 */
import { map } from "rxjs";
import {
  defineDocuments,
  type DocumentLocationResolver,
} from "sanity/presentation";

const HOMEPAGE = { title: "Homepage", href: "/" };

export const mainDocuments = defineDocuments([
  { route: "/", type: "homepageProjects" },
  {
    route: "/projects/:slug",
    filter: `_type == "project" && slug.current == $slug`,
  },
  { route: "/studio", type: "studio" },
  { route: "/contact", type: "contactDetails" },
]);

type ProjectPlaces = {
  name: string | null;
  slug: string | null;
  onHomepage: boolean;
} | null;

/**
 * Project → its case study, the Projects page, and the homepage when it is
 * picked there. Studio → /studio. Contact details → /contact and the
 * homepage (the contact block closes every page). Homepage projects → /.
 */
export const locations: DocumentLocationResolver = ({ id, type }, context) => {
  switch (type) {
    case "project":
      return context.documentStore
        .listenQuery(
          `*[_id == $id][0]{
            name,
            "slug": slug.current,
            "onHomepage": count(*[_id == "homepageProjects" && references($id)]) > 0
          }`,
          { id },
          { perspective: "drafts" },
        )
        .pipe(
          map((doc: ProjectPlaces) =>
            doc?.slug
              ? {
                  locations: [
                    {
                      title: doc.name || "Case study",
                      href: `/projects/${doc.slug}`,
                    },
                    { title: "Projects", href: "/projects" },
                    ...(doc.onHomepage ? [HOMEPAGE] : []),
                  ],
                }
              : {
                  message: "Add a web address to see this project on the site.",
                },
          ),
        );
    case "studio":
      return { locations: [{ title: "Studio", href: "/studio" }] };
    case "contactDetails":
      return {
        locations: [{ title: "Contact", href: "/contact" }, HOMEPAGE],
      };
    case "homepageProjects":
      return { locations: [HOMEPAGE] };
    default:
      return null;
  }
};

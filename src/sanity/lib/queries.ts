/**
 * GROQ queries for the public site. Each is wrapped in `defineQuery` so
 * `pnpm typegen` writes its result type into `sanity.types.ts`.
 */
import { defineQuery } from "next-sanity";

/* An image with what the site needs to draw it: the file (with its pixel
   size), alt text, and the editor's crop and focus point. */
const IMAGE = /* groq */ `{
  alt,
  crop,
  hotspot,
  asset->{ _id, url, metadata { dimensions { width, height } } }
}`;

const PICTURE = /* groq */ `{ caption, image ${IMAGE} }`;

const PROJECT = /* groq */ `{
  _id,
  "slug": slug.current,
  code,
  name,
  type,
  location,
  year,
  size,
  services,
  oneLiner,
  brief,
  whatWeDid,
  mainImage ${IMAGE},
  gallery[] ${PICTURE},
  drawings[] ${PICTURE},
  quote,
  client
}`;

/** Every published project, in the studio's drag-to-order order. */
export const PROJECTS_QUERY = defineQuery(
  `*[_type == "project" && defined(slug.current)] | order(orderRank) ${PROJECT}`,
);

export const PROJECT_BY_SLUG_QUERY = defineQuery(
  `*[_type == "project" && slug.current == $slug][0] ${PROJECT}`,
);

export const STUDIO_QUERY = defineQuery(
  `*[_id == "studio"][0]{
    founded,
    teamSize,
    handedOver,
    city,
    people[]{ name, role, portrait ${IMAGE} }
  }`,
);

export const CONTACT_QUERY = defineQuery(
  `*[_id == "contactDetails"][0]{ address, phone, whatsapp, email, careers, hours }`,
);

/* Picks whose project is deleted or not published yet come back empty and
   are dropped by `[defined(@->_id)]`, so the homepage skips them. */
export const HOMEPAGE_QUERY = defineQuery(
  `*[_id == "homepageProjects"][0]{
    "featured": featured[defined(@->_id)]->${PROJECT},
    "recentWork": recentWork[defined(@->_id)]->${PROJECT}
  }`,
);

/** The web addresses of every published project (for the 404 check). */
export const PROJECT_SLUGS_QUERY = defineQuery(
  `*[_type == "project" && defined(slug.current)].slug.current`,
);

/**
 * Content read from docs/content/projects.json and the images in
 * public/images. Plain async functions with no Next-specific APIs; phase 13
 * replaces this with a Sanity source of the same shape.
 */
import data from "../../docs/content/projects.json";
import {
  PROJECT_DRAWINGS,
  PROJECT_IMAGES,
  TEAM_PORTRAITS,
} from "../../scripts/import/images";
import { toSlug } from "../lib/slug";
import {
  drawingSrc,
  portraitSrc,
  projectImageSrc,
  siteImage,
} from "./image-paths";
import type {
  ContactDetails,
  ContentSource,
  Homepage,
  Project,
  Studio,
} from "./types";

type SourceProject = (typeof data.projects)[number];

/** Alt text for a captioned picture: "Salt House, The pool court". */
export const captionAlt = (name: string, caption: string) =>
  `${name}, ${caption.replace(/\.$/, "")}`;

function toProject(p: SourceProject): Project {
  const slug = toSlug(p.name);
  const files = PROJECT_IMAGES[p.code];
  if (!files) throw new Error(`No images mapped for ${p.code}`);
  const drawings = PROJECT_DRAWINGS[p.code];
  if (!drawings) throw new Error(`No drawings mapped for ${p.code}`);
  const alt = `${p.name}, ${p.location}`;
  return {
    slug,
    code: p.code,
    name: p.name,
    type: p.type.toLowerCase() === "commercial" ? "commercial" : "residential",
    location: p.location,
    year: p.year,
    size: p.size,
    services: p.services,
    oneLiner: p.oneLiner,
    brief: p.brief,
    whatWeDid: p.whatWeDid,
    mainImage: siteImage(projectImageSrc(slug, files.main), alt),
    // Captions pair with files in order.
    gallery: files.gallery.map((file, i) => {
      const caption = p.captions[i];
      if (!caption) throw new Error(`No caption ${i + 1} for ${p.code}`);
      return {
        image: siteImage(
          projectImageSrc(slug, file),
          captionAlt(p.name, caption),
        ),
        caption,
      };
    }),
    drawings: drawings.map((d, i) => ({
      image: siteImage(drawingSrc(slug, i + 1), captionAlt(p.name, d.caption)),
      caption: d.caption,
    })),
    quote: p.quote,
    client: p.client,
  };
}

/**
 * The studio's order for the Projects page, by project code (Figma Projects ·
 * Desktop · Design 186:12701, left to right, top to bottom). Sanity replaces
 * this with drag-to-order lists per type (phase 11). Projects missing here
 * follow in projects.json order.
 */
export const PROJECT_ORDER = [
  "P—014", // Villa Aranya
  "P—012", // Terrace House
  "P—008", // Stepwell Residence
  "P—021", // Basalt House
  "P—006", // Haveli Restoration
  "P—018", // Monsoon Pavilion
  "P—016", // The Linen Room
  "P—011", // Kanak Offices
  "P—009", // Banyan Studio
  "P—017", // Studio Pavilion
  "P—015", // Salt House
  "P—010", // Kiln & Co. Café
];

const rank = (p: Project) => {
  const i = PROJECT_ORDER.indexOf(p.code);
  return i === -1 ? PROJECT_ORDER.length : i;
};
const inPageOrder = data.projects
  .map(toProject)
  .map((p, i) => ({ p, i }))
  .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
  .map(({ p }) => p);
const projects: Project[] = [
  ...inPageOrder.filter((p) => p.type === "residential"),
  ...inPageOrder.filter((p) => p.type === "commercial"),
];
const bySlug = new Map(projects.map((p) => [p.slug, p]));

/** Hero slides 1–4 (the "grid" picks), in slide order. */
const heroSlide = (p: SourceProject) =>
  Number(/Hero slide (\d+)/i.exec(p.homepage)?.[1] ?? NaN);
const featured = data.projects
  .filter((p) => /grid/i.test(p.homepage) && !Number.isNaN(heroSlide(p)))
  .sort((a, b) => heroSlide(a) - heroSlide(b))
  .map((p) => bySlug.get(toSlug(p.name))!);
/** Basalt House (listed first in projects.json) then the "Carousel" projects. */
const recentWork = data.projects
  .filter((p) => /carousel/i.test(p.homepage))
  .map((p) => bySlug.get(toSlug(p.name))!);

const s = data.studio;
const studio: Studio = {
  founded: s.founded,
  teamSize: s.team,
  handedOver: s.handedOver,
  city: s.city,
  people: s.people.map((person) => {
    const file = TEAM_PORTRAITS[person.name];
    if (!file) throw new Error(`No portrait mapped for ${person.name}`);
    return {
      name: person.name,
      role: person.role,
      portrait: siteImage(
        portraitSrc(file),
        `Portrait of ${person.name}, ${person.role}`,
      ),
    };
  }),
};

const contact: ContactDetails = {
  address: s.address,
  phone: s.phone,
  whatsapp: s.whatsapp,
  email: s.mail,
  careers: s.careers,
  hours: s.hours,
};

const homepage: Homepage = { featured, recentWork };

export const localSource: ContentSource = {
  async getProjects() {
    return projects;
  },
  async getProject(slug) {
    return bySlug.get(slug) ?? null;
  },
  async getStudio() {
    return studio;
  },
  async getContact() {
    return contact;
  },
  async getHomepage() {
    return homepage;
  },
};

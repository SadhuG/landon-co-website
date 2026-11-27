/**
 * Projects page and Project detail copy, verbatim from Figma "L&Co v4"
 * (Projects · Desktop · Design 186:12701 / Mobile 186:13551, Project detail ·
 * Desktop · Design 186:12625 / Mobile 186:13477). Project text, codes, facts,
 * captions and quotes come from the content layer.
 */
import type { ProjectType } from "@/content";

export const projectsPage = {
  title: "Projects",
  intro:
    "Homes, offices, cafés, restaurants and other commercial spaces, from sketch to handover.",
  /** Jump links to the groups below; ↓ = further down the same page. */
  jumpArrow: "↓",
  viewProject: "View project",
  groups: {
    residential: {
      title: "Residential",
      summary:
        "Houses, flats and restorations, planned around the people who live in them.",
    },
    commercial: {
      title: "Commercial",
      summary:
        "Offices, studios, a café and a guesthouse, planned around the people who work and visit there.",
    },
  } satisfies Record<ProjectType, { title: string; summary: string }>,
};

export const projectDetail = {
  back: { arrow: "←", label: "All projects", href: "/projects" },
  facts: {
    location: "Location",
    year: "Year",
    size: "Size",
    services: "Services",
  },
  brief: "The brief",
  whatWeDid: "What we did",
  drawings: {
    title: "Drawings",
    summary:
      "The plans the house was built from. Tap a drawing to see it full size.",
    /** Drawing viewer (not in Figma: the prototype has no target for "Tap"). */
    close: "Close",
  },
  /** Figma shows "More residential"; Commercial follows the same pattern. */
  more: {
    residential: "More residential",
    commercial: "More commercial",
  } satisfies Record<ProjectType, string>,
  allProjects: { label: "All projects", href: "/projects" },
};

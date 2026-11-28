/**
 * Homepage copy, verbatim from Figma "L&Co v4" (Homepage · Desktop · Design
 * 175:7425, Homepage · Mobile · Design 186:13950). The process steps and
 * their panels live in `./process`. Project names, codes and one-liners come from the
 * content layer instead.
 *
 * Titles keep Figma's line breaks per breakpoint: `br("all")` breaks on both,
 * `br("lg")` only on desktop (a space on mobile), `br("sm")` only on mobile.
 */
import { br, type TitlePart } from "./title";

export type { Break, TitlePart } from "./title";
/** A section title whose `link` phrase is underlined, with a raised ↗ after it. */
export type LinkedTitle = {
  before?: TitlePart[];
  link: TitlePart[];
  after: TitlePart[];
  href: string;
};

export const hero = {
  headline: "Design that stands.",
  /** Visually hidden label for the slide picker. */
  pickerLabel: "Featured projects",
} as const;

export const intro = {
  title: {
    link: ["One studio"],
    after: [br(), "from the first drawing", br("lg"), "to the finished space."],
    href: "/studio",
  } satisfies LinkedTitle,
  body: "Landon & Co. is an architecture and interior studio. We take a project from first sketch to handover, so the space you see in the drawings is the space you walk into. Every line is drawn for the people who will use it every day.",
};

export const featured = {
  title: {
    link: ["Homes, offices", br("sm"), "and cafés"],
    after: [br(), "we drew, built", br("lg"), "and handed over."],
    href: "/projects",
  } satisfies LinkedTitle,
  viewProject: "View project",
  /**
   * Figma crops Villa Aranya's grid card to the veranda (image fill "Crop":
   * the visible part of the photo as fractions of its width and height).
   */
  crops: {
    "villa-aranya": {
      desktop: { x: 0.17, y: 0.4, w: 0.34, h: 0.29 },
      mobile: { x: 0.1965, y: 0.385, w: 0.287, h: 0.32 },
    },
  } as Record<string, { desktop: Crop; mobile: Crop }>,
};

export type Crop = { x: number; y: number; w: number; h: number };

export type ServiceKey =
  "architecture" | "interior" | "construction" | "turnKey";

export const services = {
  title: {
    before: ["Four ways to", br("sm")],
    link: ["work with us"],
    after: [br(), "from one set of drawings", br("lg"), "to the whole build."],
    href: "/services",
  } satisfies LinkedTitle,
  tiles: [
    {
      key: "architecture",
      title: "Architecture",
      description: "Plans, elevations and approvals.",
      href: "/services#architecture",
    },
    {
      key: "interior",
      title: "Interior",
      description: "Rooms, joinery, finishes and furniture.",
      href: "/services#interior",
    },
    {
      key: "construction",
      title: "Construction",
      description: "On-site execution we manage end to end.",
      href: "/services#construction",
    },
    {
      key: "turnKey",
      title: "Turn-key",
      description: "Handed over finished and ready to live in.",
      href: "/services#turn-key",
    },
  ] as const satisfies readonly {
    key: ServiceKey;
    title: string;
    description: string;
    href: string;
  }[],
};

export const process = {
  title: {
    link: ["How a project moves"],
    after: [
      br(),
      "from the first call",
      br("lg"),
      "to the day you get the keys.",
    ],
    href: "/process",
  } satisfies LinkedTitle,
  learnMore: "Learn more",
  firstStep: "Scroll to the first step",
  lastStep: "Scroll to the last step",
  stepsLabel: "Project steps",
};

export const recentWork = {
  title: {
    link: ["Recent work"],
    after: [br(), "from family homes", br("lg"), "to a beach guesthouse."],
    href: "/projects",
  } satisfies LinkedTitle,
  previous: "Previous project",
  next: "Next project",
  label: "Recent work",
};

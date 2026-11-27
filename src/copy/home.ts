/**
 * Homepage copy, verbatim from Figma "L&Co v4" (Homepage · Desktop · Design
 * 175:7425, Homepage · Mobile · Design 186:13950, process overlays
 * 186:13098–13110). Project names, codes and one-liners come from the
 * content layer instead.
 *
 * Titles keep Figma's line breaks per breakpoint: `br("all")` breaks on both,
 * `br("lg")` only on desktop (a space on mobile), `br("sm")` only on mobile.
 */
import type { StudioDeliverable, SiteDeliverable } from "@/content/site-images";

export type Break = { br: "all" | "lg" | "sm" };
export type TitlePart = string | Break;
/** A section title whose `link` phrase is underlined, with a raised ↗ after it. */
export type LinkedTitle = {
  before?: TitlePart[];
  link: TitlePart[];
  after: TitlePart[];
  href: string;
};

const br = (at: Break["br"] = "all"): Break => ({ br: at });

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

export type ProcessStep = {
  number: string;
  title: string;
  summary: string;
  /** Which deliverable photo the card and its panel show. */
  image:
    | { set: "studio"; key: StudioDeliverable }
    | { set: "site"; key: SiteDeliverable };
  body: string;
  youGet: [string, string, string];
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
  panel: { step: "Step", close: "Close", youGet: "What you get" },
  steps: [
    {
      number: "01",
      title: "Brief & site visit",
      summary:
        "We walk the site with you and agree on the brief, budget and timeline.",
      image: { set: "studio", key: "d01-brief" },
      body: "The first meeting happens on your site. We look at light, access, levels and what is already there, then write down what you need from the space and what you can spend.",
      youGet: [
        "A one-page brief",
        "Site photos and measurements",
        "An agreed budget and timeline",
      ],
    },
    {
      number: "02",
      title: "Concept design",
      summary:
        "Sketches, 3D views and materials, refined with you until the idea feels right.",
      image: { set: "studio", key: "d04-concept-sketches" },
      body: "We test two or three ways the space could work, with hand sketches, simple 3D models and a materials board, then refine one direction with you over a few reviews.",
      youGet: ["Concept sketches", "3D views", "A materials and mood board"],
    },
    {
      number: "03",
      title: "Drawings & approvals",
      summary:
        "Detailed architecture and interior drawings, plus permits to build.",
      image: { set: "studio", key: "d07-working-drawings" },
      body: "We turn the concept into drawings a contractor can build from and an authority can approve: plans, sections, elevations, joinery and lighting. We prepare and follow up the permit application for you.",
      youGet: [
        "Working drawings",
        "Interior and joinery details",
        "Permit submission and follow-up",
      ],
    },
    {
      number: "04",
      title: "Construction",
      summary:
        "Our site team builds what we drew, with weekly updates and photos.",
      image: { set: "site", key: "d14-daily-checks" },
      body: "Our own site team runs the build, from the first works on site to the final finishes. A site lead checks the work against the drawings every day, and you get a short update with photos each week.",
      youGet: [
        "Weekly progress reports",
        "Site visits whenever you want one",
        "Quality checks at every stage",
      ],
    },
    {
      number: "05",
      title: "Handover",
      summary:
        "A finished space with keys, warranties and a final walkthrough.",
      image: { set: "site", key: "d21-handover" },
      body: "We clean, test and check every part of the space before you get the keys, then walk through it with you. You keep the as-built drawings, warranties and a care guide for the materials we used.",
      youGet: [
        "A closed-out snag list",
        "As-built drawings",
        "Warranties and a care guide",
      ],
    },
  ] satisfies ProcessStep[],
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

export const contactCta = {
  title: [
    "Tell us about",
    br("lg"),
    "your site and when",
    br("lg"),
    "you’d like to start.",
  ] satisfies TitlePart[],
  call: "Call",
  whatsapp: "WhatsApp",
  mail: "Mail",
  address: "Address",
  more: { label: "Studio hours and what happens next", href: "/contact" },
};

export const enquiryForm = {
  name: { label: "Name", placeholder: "Your full name" },
  email: { label: "Email", placeholder: "you@example.com" },
  phone: { label: "Phone number", placeholder: "+91 98765 43210" },
  service: {
    label: "Service",
    placeholder: "Choose a service",
    options: ["Architecture", "Interior", "Construction", "Turn-key"],
  },
  message: {
    label: "Message",
    placeholder:
      "Tell us about the site, the size and when you’d like to start.",
  },
  submit: "Send enquiry",
  sending: "Sending…",
  /** Figma prototype: every Send enquiry goes to Contact · Sent (phase 06). */
  sentHref: "/contact/sent",
};

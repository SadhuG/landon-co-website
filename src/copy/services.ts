/**
 * Services page copy, verbatim from Figma "L&Co v4" (Services · Desktop ·
 * Design 186:12893, Mobile 186:13743). Layout R: text pinned left, pictures
 * scrolling right. No durations ("Typical length" was removed 2026-11-27).
 */
import type { DeliverableRef } from "@/content/site-images";

export type ServiceId =
  "architecture" | "interior" | "construction" | "turn-key";

export type Service = {
  /** Section id: footer, homepage tiles and project facts link to /services#<id>. */
  id: ServiceId;
  title: string;
  summary: string;
  /** "See it in <project> ↗" → that project's page. */
  example: { label: string; slug: string };
  /** Each picture's caption is also its row in the pinned index. */
  pictures: { caption: string; image: DeliverableRef }[];
};

export const servicesPage = {
  title: "Services",
  intro:
    "Four ways to work with us: pick one, or let us carry the whole project from first sketch to handover.",
  jumpArrow: "↓",
  startProject: { label: "Start a project", href: "/contact" },
} as const;

export const services: Service[] = [
  {
    id: "architecture",
    title: "Architecture",
    summary:
      "From a first sketch to a set of drawings you can build from and get approved.",
    example: { label: "See it in Studio Pavilion", slug: "studio-pavilion" },
    pictures: [
      {
        caption: "Site study and brief",
        image: { set: "site", key: "d02-site-survey" },
      },
      {
        caption: "Concept sketches and 3D massing",
        image: { set: "studio", key: "d05-massing-models" },
      },
      {
        caption: "Plans, sections and elevations",
        image: { set: "studio", key: "d07-working-drawings" },
      },
      {
        caption: "Permit submission and follow-up",
        image: { set: "studio", key: "d09-permit-set" },
      },
    ],
  },
  {
    id: "interior",
    title: "Interior",
    summary:
      "Rooms, joinery, lighting and furniture, designed together so the house feels finished.",
    example: { label: "See it in The Linen Room", slug: "the-linen-room" },
    pictures: [
      {
        caption: "Room layouts and furniture plans",
        image: { set: "studio", key: "d10-furniture-plan" },
      },
      {
        caption: "Kitchen, wardrobe and joinery drawings",
        image: { set: "studio", key: "d08-joinery-drawings" },
      },
      {
        caption: "Lighting and electrical plans",
        image: { set: "studio", key: "d11-lighting-plan" },
      },
      {
        caption: "Materials, finishes and sourcing",
        image: { set: "site", key: "d12-materials-sourcing" },
      },
    ],
  },
  {
    id: "construction",
    title: "Construction",
    summary:
      "Our own site team builds from the drawings, ours or another architect’s.",
    example: { label: "See it in Kanak Offices", slug: "kanak-offices" },
    pictures: [
      {
        caption: "Cost estimate and build schedule",
        image: { set: "studio", key: "d03-budget" },
      },
      {
        caption: "Contractors and materials managed by us",
        image: { set: "site", key: "d13-deliveries" },
      },
      {
        caption: "Daily checks by a site lead",
        image: { set: "site", key: "d14-daily-checks" },
      },
      {
        caption: "Weekly updates with photos",
        image: { set: "site", key: "d15-weekly-report" },
      },
    ],
  },
  {
    id: "turn-key",
    title: "Turn-key",
    summary: "One contract from first sketch to the day you get the keys.",
    example: { label: "See it in Villa Aranya", slug: "villa-aranya" },
    pictures: [
      {
        caption: "Architecture and interior design",
        image: { set: "tile", key: "architecture" },
      },
      {
        caption: "Permits and approvals",
        image: { set: "studio", key: "d22-approved-drawings" },
      },
      {
        caption: "Construction and site management",
        image: { set: "site", key: "d16-site-visit" },
      },
      {
        caption: "Furnishing, styling and handover",
        image: { set: "site", key: "d21-handover" },
      },
    ],
  },
];

/** "Which one fits?" (desktop table; mobile lists what each service includes). */
export const compare = {
  title: "Which one fits?",
  summary:
    "What each service covers. Turn-key is the other three in one contract.",
  included: "Included",
  notIncluded: "Not included",
  /** Shown in cells a service doesn't cover (Stone). */
  dash: "—",
  rows: [
    {
      label: "Concept and architectural drawings",
      includes: ["architecture", "turn-key"],
    },
    {
      label: "Interior design and joinery",
      includes: ["interior", "turn-key"],
    },
    {
      label: "Permits and approvals",
      includes: ["architecture", "turn-key"],
    },
    {
      label: "Building on site",
      includes: ["construction", "turn-key"],
    },
    {
      label: "Furnishing and styling",
      includes: ["interior", "turn-key"],
    },
  ] satisfies { label: string; includes: ServiceId[] }[],
} as const;

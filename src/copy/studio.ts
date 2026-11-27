/**
 * Studio page copy, verbatim from Figma "L&Co v4" (Studio · Desktop · Design
 * 186:12536, Mobile 186:13382). Facts, team, portraits and the careers email
 * come from the content layer.
 */
import type { LineColumnItem } from "@/components/site/line-columns";

export const studioPage = {
  title: "Studio",
  intro:
    "Landon & Co. is an architecture and interior studio. We take a project from first sketch to handover, so the space you see in the drawings is the space you walk into.",
  facts: {
    founded: "Founded",
    team: "Team",
    handedOver: "Handed over",
    city: "Studio",
  },
  howWeWork: {
    title: "How we work",
    summary: "Three things every project gets, whatever its size.",
    columns: [
      {
        title: "We build what we draw",
        text: "Our own site team builds from our drawings, so nothing gets lost between the design and the finished space.",
        link: { label: "How we build", href: "/services" },
      },
      {
        title: "You see the site every week",
        text: "A short update with photos each week, and site visits whenever you want one.",
        link: { label: "See the five steps", href: "/process" },
      },
      {
        title: "Made for the climate",
        text: "Shade, cross-breezes and local materials come first, so buildings stay cool and age well.",
        link: {
          label: "See it in Villa Aranya",
          href: "/projects/villa-aranya",
        },
      },
    ] satisfies LineColumnItem[],
  },
  team: {
    title: "The team",
    summary: "Architects, interior designers and the site team, in one studio.",
  },
  careers: {
    /** Footer "Careers" links here (/studio#careers). */
    id: "careers",
    title: "Careers",
    text: "We’re always glad to hear from architects, interior designers and site engineers. Write to us to ask about current openings, or send your CV with a few pieces of work.",
  },
};

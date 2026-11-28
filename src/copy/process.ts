/**
 * The five process steps and the Process page, verbatim from Figma "L&Co v4"
 * (Process · Desktop · Design 186:12749, Mobile 186:13592; step panels
 * Overlay · Process 01–05 186:13110…186:13098 / 186:13940…186:13932).
 * The homepage Process cards and panels use the same steps. No durations
 * anywhere (user decision, 2026-11-26).
 */
import type { DeliverableRef } from "@/content/site-images";

export type Deliverable = {
  /** Card title on the Process page; also a "What you get" row in the panel. */
  title: string;
  /** Small Stone line under the title. */
  note: string;
  image: DeliverableRef;
};

export type ProcessStep = {
  number: string;
  title: string;
  /** Section id on /process (the ↓ links jump here). */
  id: string;
  /** Homepage card text. */
  summary: string;
  /** Which deliverable photo the homepage card and the panel show. */
  image: DeliverableRef;
  /** Panel text and the Process page paragraph. */
  body: string;
  /** "You leave this step with": three cards (Process page), three rows (panel). */
  deliverables: [Deliverable, Deliverable, Deliverable];
  /** Line opposite "You leave this step with"; links to the next step when `next` is set. */
  handoff: string;
  next?: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Brief & site visit",
    id: "brief-site-visit",
    summary:
      "We walk the site with you and agree on the brief, budget and timeline.",
    image: { set: "studio", key: "d01-brief" },
    body: "The first meeting happens on your site. We look at light, access, levels and what is already there, then write down what you need from the space and what you can spend.",
    deliverables: [
      {
        title: "A one-page brief",
        note: "1 page, signed off by you",
        image: { set: "studio", key: "d01-brief" },
      },
      {
        title: "Site photos and measurements",
        note: "About 60 photos and a levels survey",
        image: { set: "site", key: "d02-site-survey" },
      },
      {
        title: "An agreed budget and timeline",
        note: "A cost range and a start date",
        image: { set: "studio", key: "d03-budget" },
      },
    ],
    handoff: "These go into 02 Concept design",
    next: "concept-design",
  },
  {
    number: "02",
    title: "Concept design",
    id: "concept-design",
    summary:
      "Sketches, 3D views and materials, refined with you until the idea feels right.",
    image: { set: "studio", key: "d04-concept-sketches" },
    body: "We test two or three ways the space could work, with hand sketches, simple 3D models and a materials board, then refine one direction with you over a few reviews.",
    deliverables: [
      {
        title: "Concept sketches",
        note: "Two or three options, drawn by hand",
        image: { set: "studio", key: "d04-concept-sketches" },
      },
      {
        title: "3D views",
        note: "Simple models of each option, inside and out",
        image: { set: "studio", key: "d05-massing-models" },
      },
      {
        title: "A materials and mood board",
        note: "Samples you can hold, plus a printed board",
        image: { set: "studio", key: "d06-mood-board" },
      },
    ],
    handoff: "These go into 03 Drawings & approvals",
    next: "drawings-approvals",
  },
  {
    number: "03",
    title: "Drawings & approvals",
    id: "drawings-approvals",
    summary:
      "Detailed architecture and interior drawings, plus permits to build.",
    image: { set: "studio", key: "d07-working-drawings" },
    body: "We turn the concept into drawings a contractor can build from and an authority can approve: plans, sections, elevations, joinery and lighting. We prepare and follow up the permit application for you.",
    deliverables: [
      {
        title: "Working drawings",
        note: "Plans, sections and elevations to build from",
        image: { set: "studio", key: "d07-working-drawings" },
      },
      {
        title: "Interior and joinery details",
        note: "Built-in furniture, counters, lighting and finishes",
        image: { set: "studio", key: "d08-joinery-drawings" },
      },
      {
        title: "Permit submission and follow-up",
        note: "We file it and chase it until it is approved",
        image: { set: "studio", key: "d09-permit-set" },
      },
    ],
    handoff: "These go to the site team in 04 Construction",
    next: "construction",
  },
  {
    number: "04",
    title: "Construction",
    id: "construction",
    summary:
      "Our site team builds what we drew, with weekly updates and photos.",
    image: { set: "site", key: "d14-daily-checks" },
    body: "Our own site team runs the build, from the first works on site to the final finishes. A site lead checks the work against the drawings every day, and you get a short update with photos each week.",
    deliverables: [
      {
        title: "Weekly progress reports",
        note: "A short note with photos, every Friday",
        image: { set: "site", key: "d15-weekly-report" },
      },
      {
        title: "Site visits whenever you want one",
        note: "Walk the site with your site lead",
        image: { set: "site", key: "d16-site-visit" },
      },
      {
        title: "Quality checks at every stage",
        note: "Signed off against the drawings as we go",
        image: { set: "site", key: "d17-quality-check" },
      },
    ],
    handoff: "Next: 05 Handover",
    next: "handover",
  },
  {
    number: "05",
    title: "Handover",
    id: "handover",
    summary: "A finished space with keys, warranties and a final walkthrough.",
    image: { set: "site", key: "d21-handover" },
    body: "We clean, test and check every part of the space before you get the keys, then walk through it with you. You keep the as-built drawings, warranties and a care guide for the materials we used.",
    deliverables: [
      {
        title: "A closed-out snag list",
        note: "Every last fix listed and closed before handover",
        image: { set: "site", key: "d18-snag-list" },
      },
      {
        title: "As-built drawings",
        note: "The space as it was actually built",
        image: { set: "studio", key: "d19-as-built" },
      },
      {
        title: "Warranties and a care guide",
        note: "How to look after each material we used",
        image: { set: "studio", key: "d20-care-guide" },
      },
    ],
    handoff: "Then the space is yours",
  },
];

/** Side panel (Overlay · Process 0X). */
export const processPanel = {
  step: "Step",
  close: "Close",
  youGet: "What you get",
} as const;

export const processPage = {
  title: "Process",
  /* Figma's desktop text starts "Hoé", a typo; the mobile frame has "How". */
  intro:
    "How a project moves from the first call to the day you get the keys, and what you get at each step. Homes, offices, cafés, restaurants and other commercial spaces all go through the same five steps.",
  /** Step labels read "Step 01" (no "of 05"). */
  step: "Step",
  youLeave: "You leave this step with",
  jumpArrow: "↓",
  stepsLabel: "Project steps",
  faq: {
    title: "Questions people ask",
    summary: "Not covered here? Call or message us and we’ll answer it.",
    open: "–",
    closed: "+",
    items: [
      {
        question: "How are your fees worked out?",
        answer:
          "Design fees are a share of the build cost, agreed in the brief. You get a written cost estimate before any drawing starts, and it is updated at the end of each step.",
      },
      {
        question: "Can we hire you for one step only?",
        answer:
          "Yes. Many clients come to us for drawings only, or bring another architect’s drawings for our team to build. Each step is priced on its own.",
      },
      {
        question: "Do you take projects outside the city?",
        answer:
          "Yes, across India. Our projects run from Udaipur to Kochi. Away from Pune, a site engineer is on site every working day and the site lead visits on a fixed schedule.",
      },
      {
        question: "How often will we meet?",
        answer:
          "At the end of every step, to sign it off, and at the site whenever you want. In between you get a short update with photos each week.",
      },
      {
        question: "Can we change the design once building has started?",
        answer:
          "Yes. We price each change and show what it does to cost and timing first. Nothing is built until you agree in writing.",
      },
      {
        question: "Who owns the drawings?",
        answer:
          "You get the full set of drawings at handover to keep, for repairs and future changes. The design stays credited to the studio.",
      },
    ],
  },
} as const;

/**
 * Legal pages copy, verbatim from Figma "L&Co v4" (Legal · Terms · Desktop ·
 * Design 186:12289 / Mobile 186:13145, Legal · Privacy · Desktop · Design
 * 186:12342 / Mobile 186:13201). Section headings double as the "On this
 * page" labels, as in Figma.
 */

/**
 * A run of section text: plain, or the studio email (from the content layer's
 * contact details), linked with mailto.
 */
export type LegalRun = string | { link: "studioEmail" };

export type LegalSection = {
  /** In-page anchor, used by the "On this page" links. */
  id: string;
  heading: string;
  body: LegalRun[];
};

export type LegalPage = {
  href: "/terms" | "/privacy";
  title: string;
  updated: string;
  sections: LegalSection[];
};

export const legalCopy = {
  onThisPage: "On this page",
  /** Mobile contents links: label, two spaces, ↓ (further down the page). */
  jumpArrow: "↓",
  tabsLabel: "Legal",
  /** Tab order as in Figma: Privacy, then Terms. */
  tabs: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

export const termsPage: LegalPage = {
  href: "/terms",
  title: "Terms of use",
  updated: "Last updated 21 November 2026",
  sections: [
    {
      id: "using-this-site",
      heading: "1. Using this site",
      body: [
        "This site shows the work of Landon & Co. You are welcome to read it, share it and link to it.",
      ],
    },
    {
      id: "our-drawings-and-photos",
      heading: "2. Our drawings and photos",
      body: [
        "Drawings, photographs and text on this site belong to Landon & Co. or to the photographers credited. Ask us before using them anywhere else.",
      ],
    },
    {
      id: "project-information",
      heading: "3. Project information",
      body: [
        "Projects are shown as they were handed over. Sizes, materials and costs mentioned here are a guide, not an offer.",
      ],
    },
    {
      id: "enquiries",
      heading: "4. Enquiries",
      body: [
        "Sending an enquiry does not commit you or us to a project. Work starts only once we have both signed an agreement.",
      ],
    },
    {
      id: "links-to-other-sites",
      heading: "5. Links to other sites",
      body: [
        "Where we link to other services, such as maps or WhatsApp, their own terms apply.",
      ],
    },
    {
      id: "changes-to-these-terms",
      heading: "6. Changes to these terms",
      body: [
        "We may update these terms from time to time. The date at the top shows the last change.",
      ],
    },
    {
      id: "contact",
      heading: "7. Contact",
      body: [
        "Questions about these terms go to ",
        { link: "studioEmail" },
        " or to the studio address below.",
      ],
    },
  ],
};

export const privacyPage: LegalPage = {
  href: "/privacy",
  title: "Privacy policy",
  updated: "Last updated 21 November 2026",
  sections: [
    {
      id: "what-we-collect",
      heading: "1. What we collect",
      body: [
        "When you send an enquiry we collect your name, email, phone number, the service you chose and your message. We also collect basic, anonymous data about how the site is used.",
      ],
    },
    {
      id: "how-we-use-it",
      heading: "2. How we use it",
      body: [
        "We use your details only to reply to your enquiry and, if you become a client, to run your project. We never sell your details.",
      ],
    },
    {
      id: "who-we-share-it-with",
      heading: "3. Who we share it with",
      body: [
        "We share details only with services that help us run the studio, such as email and hosting, and only as much as they need.",
      ],
    },
    {
      id: "how-long-we-keep-it",
      heading: "4. How long we keep it",
      body: [
        "Enquiries that don’t become projects are deleted after 12 months. Project records are kept for as long as the law requires.",
      ],
    },
    {
      id: "your-rights",
      heading: "5. Your rights",
      body: [
        "You can ask to see, correct or delete the details we hold about you at any time. Write to us and we’ll reply within 30 days.",
      ],
    },
    {
      id: "cookies",
      heading: "6. Cookies",
      body: [
        "We use a small number of cookies to keep the site working and to count visits. You can turn non-essential cookies off in your browser.",
      ],
    },
    {
      id: "contact",
      heading: "7. Contact",
      body: [
        "Questions about this policy go to ",
        { link: "studioEmail" },
        " or to the studio address below.",
      ],
    },
  ],
};

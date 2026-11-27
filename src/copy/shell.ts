/**
 * Nav, mobile menu and footer copy, verbatim from Figma "L&Co v4"
 * (Nav 15:945, Mobile / Menu 163:5353, Footer v2 15:1680, Mobile / Footer 52:5274).
 */

export type ShellLink = { label: string; href: string };

export const brand = {
  name: "Landon & Co.",
  short: "L&Co",
  tagline: "Architecture, interiors and construction",
  bigName: "LANDON & CO.",
  copyright: "© 2026 Landon & Co.",
} as const;

export const startProject: ShellLink = {
  label: "Start a project",
  href: "/contact",
};

export const navLinks: ShellLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Studio", href: "/studio" },
];

export const menuLinks: ShellLink[] = [
  ...navLinks,
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; links: ShellLink[] }[] = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "/studio" },
      { label: "Process", href: "/process" },
      { label: "Careers", href: "/studio#careers" },
    ],
  },
  {
    title: "Projects",
    links: [
      { label: "Residential", href: "/projects#residential" },
      { label: "Commercial", href: "/projects#commercial" },
      { label: "All projects", href: "/projects" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Architecture", href: "/services#architecture" },
      { label: "Interior", href: "/services#interior" },
      { label: "Construction", href: "/services#construction" },
      { label: "Turn-key", href: "/services#turn-key" },
    ],
  },
];

/** Labels of the footer Contact column; addresses come from content.getContact(). */
export const footerContact = {
  title: "Contact",
  call: "Call",
  whatsapp: "WhatsApp",
  mail: "Mail",
  instagram: "Instagram",
  /** Placeholder, as in Figma, until the studio account exists. */
  instagramHref: "https://www.instagram.com/",
} as const;

export const legalLinks: ShellLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

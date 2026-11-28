/**
 * Content shapes the pages use. They mirror the Sanity content model
 * (Project, Studio, Contact details, Homepage projects), so phase 13 can swap
 * the local source for Sanity without changing any page.
 */

export type SiteImage = {
  /** Public path, e.g. "/images/projects/basalt-house/a4-finished.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Focus point for cropping, 0–1 from the top-left (Sanity hotspot). */
  hotspot?: { x: number; y: number };
};

export type ProjectType = "residential" | "commercial";

export type GalleryItem = { image: SiteImage; caption: string };

export type Project = {
  slug: string;
  /** "P—021": capital P, em dash, three digits. */
  code: string;
  name: string;
  type: ProjectType;
  location: string;
  year: string;
  size: string;
  services: string;
  oneLiner: string;
  brief: string;
  whatWeDid: string;
  mainImage: SiteImage;
  /** Photos in caption order; the first is usually the main image. */
  gallery: GalleryItem[];
  /** The three drawings in the Drawings band (plans, section). */
  drawings: GalleryItem[];
  quote: string;
  client: string;
};

export type Person = { name: string; role: string; portrait: SiteImage };

export type Studio = {
  founded: string;
  teamSize: string;
  handedOver: string;
  city: string;
  people: Person[];
};

export type ContactDetails = {
  address: string[];
  phone: string;
  whatsapp: string;
  email: string;
  careers: string;
  hours: string;
};

export type Homepage = { featured: Project[]; recentWork: Project[] };

export type ContentSource = {
  getProjects(): Promise<Project[]>;
  getProject(slug: string): Promise<Project | null>;
  getStudio(): Promise<Studio>;
  getContact(): Promise<ContactDetails>;
  getHomepage(): Promise<Homepage>;
};

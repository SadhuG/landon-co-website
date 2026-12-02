import type { SchemaTypeDefinition } from "sanity";
import { contactDetails } from "./contactDetails";
import { homepageProjects } from "./homepageProjects";
import { galleryItem } from "./objects/galleryItem";
import { imageWithAlt } from "./objects/imageWithAlt";
import { person } from "./objects/person";
import { project } from "./project";
import { studio } from "./studio";

/** Every content type the dashboard edits. */
export const schemaTypes: SchemaTypeDefinition[] = [
  homepageProjects,
  project,
  studio,
  contactDetails,
  imageWithAlt,
  galleryItem,
  person,
];

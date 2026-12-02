import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { ProjectsIcon } from "@sanity/icons/Projects";
import type { StructureResolver } from "sanity/structure";

/** The singletons: one page each, opened straight from the sidebar. */
export const SINGLETONS = {
  homepageProjects: "Homepage projects",
  studio: "Studio",
  contactDetails: "Contact details",
} as const;

/**
 * The dashboard sidebar: Homepage projects · Projects (Residential and
 * Commercial, each drag-to-order) · Studio · Contact details.
 */
export const structure: StructureResolver = (S, context) => {
  const projectsOfType = (
    projectType: "residential" | "commercial",
    title: string,
  ) => {
    const item = orderableDocumentListDeskItem({
      type: "project",
      id: `projects-${projectType}`,
      title,
      icon: ProjectsIcon,
      // Not `$type`: the plugin sets its own `$type` (the document type).
      filter: "type == $projectType",
      params: { projectType },
      S,
      context,
    });
    // The plugin titles the opened list after the document type ("Project");
    // show the group's name instead.
    return Object.assign(item, {
      child: Object.assign(item.child as object, { title }),
    });
  };

  return S.list()
    .title("Content")
    .items([
      S.listItem().singleton("homepageProjects"),
      S.divider(),
      S.listItem()
        .id("projects")
        .title("Projects")
        .icon(ProjectsIcon)
        .child(
          S.list()
            .id("projects-by-type")
            .title("Projects")
            .items([
              projectsOfType("residential", "Residential"),
              projectsOfType("commercial", "Commercial"),
            ]),
        ),
      S.divider(),
      S.listItem().singleton("studio"),
      S.listItem().singleton("contactDetails"),
    ]);
};

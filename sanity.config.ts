"use client";

/**
 * The L&Co dashboard (Sanity Studio), served by Next.js at /admin
 * (`src/app/admin/[[...tool]]/page.tsx`).
 */
import { DesktopIcon } from "@sanity/icons/Desktop";
import { visionTool } from "@sanity/vision";
import { defineConfig, defineSingleton } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { Mark } from "./src/sanity/branding/Mark";
import { theme } from "./src/sanity/branding/theme";
import { locations, mainDocuments } from "./src/sanity/presentation";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { SINGLETONS, structure } from "./src/sanity/structure";

/* Singletons can't be duplicated (Sanity removes that action); these keep
   them from being deleted or taken off the site too. */
const SINGLETON_HIDDEN_ACTIONS = new Set(["delete", "unpublish", "duplicate"]);

/* The query playground is a developer tool: only while building locally. */
const devTools =
  process.env.NODE_ENV === "development"
    ? [visionTool({ defaultApiVersion: apiVersion })]
    : [];

export default defineConfig({
  name: "default",
  title: "Landon & Co.",
  icon: Mark,
  theme,
  basePath: "/admin",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  // Editors publish straight away: no Releases or Scheduled Drafts tools.
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  document: {
    singletons: Object.entries(SINGLETONS).map(([id, title]) =>
      defineSingleton({ documentId: id, schemaType: id, title }),
    ),
    actions: (prev, context) =>
      context.singleton
        ? prev.filter(
            ({ action }) => !action || !SINGLETON_HIDDEN_ACTIONS.has(action),
          )
        : prev,
    // Drop the "Singleton" tag Sanity prints beside "Edited" in the footer.
    badges: (prev) =>
      prev.filter((badge) => badge.displayName !== "SingletonBadge"),
  },
  plugins: [
    structureTool({ structure }),
    // The site beside the form, with click-to-edit (src/sanity/presentation.ts).
    presentationTool({
      name: "preview",
      title: "Preview",
      icon: DesktopIcon,
      previewUrl: {
        initial: "/",
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve: { mainDocuments, locations },
    }),
    ...devTools,
  ],
});

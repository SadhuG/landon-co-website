"use client";

/**
 * The L&Co dashboard (Sanity Studio), served by Next.js at /admin
 * (`src/app/admin/[[...tool]]/page.tsx`).
 */
import { visionTool } from "@sanity/vision";
import { defineConfig, defineSingleton } from "sanity";
import { structureTool } from "sanity/structure";
import { Mark } from "./src/sanity/branding/Mark";
import { theme } from "./src/sanity/branding/theme";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { SINGLETONS, structure } from "./src/sanity/structure";

/* Singletons can't be duplicated (Sanity removes that action); these keep
   them from being deleted or taken off the site too. */
const SINGLETON_HIDDEN_ACTIONS = new Set(["delete", "unpublish", "duplicate"]);

export default defineConfig({
  name: "default",
  title: "Landon & Co.",
  icon: Mark,
  theme,
  basePath: "/admin",
  projectId,
  dataset,
  schema: { types: schemaTypes },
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
  },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});

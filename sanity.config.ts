"use client";

/**
 * The L&Co dashboard (Sanity Studio), served by Next.js at /admin
 * (`src/app/admin/[[...tool]]/page.tsx`).
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { Mark } from "./src/sanity/branding/Mark";
import { theme } from "./src/sanity/branding/theme";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "default",
  title: "Landon & Co.",
  icon: Mark,
  theme,
  basePath: "/admin",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
});

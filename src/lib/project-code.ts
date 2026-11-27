import type { Project } from "@/content";

/**
 * The Laterite label on project cards and carousel captions:
 * "P—014 · RESIDENTIAL · ALIBAG" (code, type, city; no year).
 */
export function projectCodeLine({
  code,
  type,
  location,
}: Pick<Project, "code" | "type" | "location">) {
  const city = location.split(",")[0].trim();
  return [code, type, city].join(" · ").toUpperCase();
}

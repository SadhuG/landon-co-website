/**
 * The L&Co dashboard at /admin. Everything under /admin is handled by the
 * Studio's own router, so this catch-all page only mounts it.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function AdminPage() {
  return <NextStudio config={config} />;
}

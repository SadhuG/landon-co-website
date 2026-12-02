/**
 * Live content for the public site's layout: `<SanityLive>` keeps pages
 * fresh after a publish, and inside the dashboard preview (draft mode)
 * `<VisualEditing>` adds the click-to-edit overlays. Nothing when Sanity
 * isn't configured (the site then reads local files).
 */
import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";

export async function LiveContent() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return null;
  const [{ isEnabled: preview }, { SanityLive }] = await Promise.all([
    draftMode(),
    import("@/sanity/lib/live"),
  ]);
  return (
    <>
      <SanityLive includeDrafts={preview} />
      {preview ? <VisualEditing /> : null}
    </>
  );
}

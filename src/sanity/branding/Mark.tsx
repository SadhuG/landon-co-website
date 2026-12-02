import { MARK_PATH } from "@/components/site/logo";

/**
 * The L&Co mark (the slanted cross) as the dashboard's icon, beside the name
 * "Landon & Co." in the top bar. Same artwork as the site's logo, exported
 * from Figma; it takes the surrounding text colour and is sized at 1em.
 */
export function Mark() {
  return (
    <svg
      // Square box around the 179.643 × 166.208 mark, so it sits centred
      // in the Studio's square icon slot.
      viewBox="0 -6.7175 179.643 179.643"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={MARK_PATH} />
    </svg>
  );
}

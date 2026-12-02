/**
 * Checks the dashboard runs before publishing. Pure functions, so they are
 * tested without Sanity running; the schemas call them from `Rule.custom`.
 */
export { toSlug } from "@/lib/slug";

/** "P—021": capital P, an em dash (U+2014), three digits. */
export const PROJECT_CODE = /^P—\d{3}$/;

/** Hyphen, en dash, minus sign or no dash at all, in place of the em dash. */
const WRONG_DASH = /^P\s*[-‐‑‒–−]?\s*(\d{3})$/;

export function checkProjectCode(code: string | undefined): true | string {
  const value = code?.trim();
  if (!value) return "Add the project code, like P—021";
  if (PROJECT_CODE.test(value)) return true;
  const wrongDash = value.match(WRONG_DASH);
  if (wrongDash) return `Use an em dash: P—${wrongDash[1]}`;
  return "A project code is P, an em dash and three digits, like P—021";
}

type Pick = { _ref: string };

export function checkPickCount(
  refs: Pick[] | undefined,
  min: number,
  max: number,
): true | string {
  const count = refs?.length ?? 0;
  if (count >= min && count <= max) return true;
  return min === max
    ? `Pick exactly ${min} projects (${count} picked)`
    : `Pick between ${min} and ${max} projects (${count} picked)`;
}

export function checkUniquePicks(refs: Pick[] | undefined): true | string {
  const ids = (refs ?? []).map((r) => r._ref);
  return new Set(ids).size === ids.length
    ? true
    : "Each project can only appear once in this list";
}

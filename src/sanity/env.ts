/** Sanity connection settings, read from `.env.local` (see `.env.example`). */

export const apiVersion = "2026-11-28";

/** Returns the value, or stops with a clear message when it is missing. */
export function assertValue<T>(v: T | undefined, message: string): T {
  if (v === undefined || v === "") throw new Error(message);
  return v;
}

// Written out in full so Next.js can inline the NEXT_PUBLIC_ values.
export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Missing NEXT_PUBLIC_SANITY_PROJECT_ID",
);

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "Missing NEXT_PUBLIC_SANITY_DATASET",
);

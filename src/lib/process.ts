/**
 * Process panels are reachable by URL hash: `/process#step-03` (or
 * `/#step-03` on the homepage) opens step 03's side panel.
 */
const HASH = /^#?step-(\d{2})$/;

/** "03" → "#step-03" */
export const stepHash = (number: string) => `#step-${number}`;

/** "#step-03" → 2 (the panel index); anything else → null. */
export function stepIndexFromHash(hash: string, count: number): number | null {
  const match = HASH.exec(hash);
  if (!match) return null;
  const index = Number(match[1]) - 1;
  return index >= 0 && index < count ? index : null;
}

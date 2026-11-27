/** Index helpers for the circular homepage carousels. */

export const wrapIndex = (i: number, n: number) => ((i % n) + n) % n;

/**
 * Where card `i` sits relative to the active card, from -n/2 to n/2 - 1
 * (0 = active, -1 = left neighbour, 1 = right neighbour …), wrapping round.
 */
export function relativeSlot(i: number, active: number, n: number) {
  const d = wrapIndex(i - active, n);
  return d >= Math.ceil(n / 2) ? d - n : d;
}

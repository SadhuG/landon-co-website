/**
 * Scroll tracking for the Services index (which picture is being read) and the
 * Process step bar. Pure, so the pages' scroll handlers stay thin.
 */

/**
 * Index of the last item whose top (px from the viewport top) has reached the
 * reading line; the first item until any has.
 */
export function activeIndex(tops: number[], line: number): number {
  let active = 0;
  tops.forEach((top, i) => {
    if (top <= line) active = i;
  });
  return active;
}

/**
 * The process bar is stuck once the step section's top (where the bar's
 * segments sit in the page) minus the stuck bar's padding above them has
 * reached the sticky line under the nav.
 */
export function isStuck(sectionTop: number, stickTop: number, above: number) {
  return sectionTop - above <= stickTop;
}

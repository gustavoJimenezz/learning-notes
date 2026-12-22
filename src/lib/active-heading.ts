/**
 * Index of the section being read: the last heading above the reading line, or
 * the last one at the end of the page. Returns -1 before the first heading.
 */
export function findActiveHeading(
  headingTops: readonly number[],
  readingLine: number,
  isPageEnd: boolean,
): number {
  if (isPageEnd) return headingTops.length - 1;
  return headingTops.findLastIndex((top) => top <= readingLine);
}

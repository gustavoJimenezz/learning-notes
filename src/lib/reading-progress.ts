/**
 * How much of each section is above the reading line, from 0 to 1. Every
 * section ends where the next one starts; `lastEnd` closes the last one.
 */
export function getReadingProgress(
  sectionTops: readonly number[],
  lastEnd: number,
  readingLine: number,
  isPageEnd: boolean,
): number[] {
  return sectionTops.map((top, index) => {
    if (isPageEnd) return 1;
    // An empty section has no length: it is read as soon as it is reached.
    const length = Math.max(1, (sectionTops[index + 1] ?? lastEnd) - top);
    return Math.min(1, Math.max(0, (readingLine - top) / length));
  });
}

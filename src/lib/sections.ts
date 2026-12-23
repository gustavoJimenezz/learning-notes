export const SECTION_ORDER = [
  'Contexto',
  'Evidencias y notas',
  'Conclusiones',
  'Bibliografía',
] as const;

const normalize = (title: string) =>
  title.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();

/** Stable name of a section for styles: "Evidencias y notas" is "evidencias-y-notas". */
export const getSectionKey = (title: string) =>
  normalize(title)
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');

const positions = new Map(
  SECTION_ORDER.map((title, index) => [normalize(title), index]),
);

/** Known sections that appear after one they should precede. Other headings are ignored. */
export function findMisplacedSections(body: string): string[] {
  const withoutCode = body.replace(/^(`{3,}|~{3,})[\s\S]*?^\1/gm, '');
  let last = -1;
  const misplaced: string[] = [];

  for (const [, title = ''] of withoutCode.matchAll(/^##[ \t]+(.+)$/gm)) {
    const position = positions.get(normalize(title));
    if (position === undefined) continue;
    if (position < last) misplaced.push(title.trim());
    else last = position;
  }
  return misplaced;
}

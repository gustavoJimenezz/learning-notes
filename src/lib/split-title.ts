/** Splits a title after its first colon followed by a space. No text is lost. */
export function splitTitle(title: string): { main: string; rest?: string } {
  const [, main, rest] = title.trim().match(/^(.*?:)\s+(.+)$/s) ?? [];
  return main && rest ? { main, rest } : { main: title.trim() };
}

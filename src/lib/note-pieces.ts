/** Marks the bold text that opens a list item, so it can be shown as its title. */
export const markItemTitles = (html: string) =>
  html.replace(
    /(<li>\s*(?:<p>\s*)?)<strong>/g,
    '$1<strong class="note-item-title">',
  );

/** Separates the only figure of a piece from the text before and after it. */
export function splitFigure(html: string): {
  before: string;
  figure: string;
  after: string;
} {
  const start = html.indexOf('<figure');
  const end = html.lastIndexOf('</figure>');
  if (start < 0 || end < start) return { before: html, figure: '', after: '' };

  const close = end + '</figure>'.length;
  return {
    before: html.slice(0, start).trim(),
    figure: html.slice(start, close),
    after: html.slice(close).trim(),
  };
}

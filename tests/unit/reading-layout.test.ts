import { describe, expect, it } from 'vitest';
import { markItemTitles, splitFigure } from '../../src/lib/note-pieces';
import { getReadingProgress } from '../../src/lib/reading-progress';
import { getSectionKey } from '../../src/lib/sections';
import { splitTitle } from '../../src/lib/split-title';

describe('splitTitle', () => {
  it.each([
    ['Sin dos puntos', 'Sin dos puntos', undefined],
    ['Tema: detalle', 'Tema:', 'detalle'],
    ['Tema: detalle: más', 'Tema:', 'detalle: más'],
    ['Termina en dos puntos:', 'Termina en dos puntos:', undefined],
    ['A las 10:30 en punto', 'A las 10:30 en punto', undefined],
  ])('%s', (title, main, rest) => {
    expect(splitTitle(title)).toEqual(rest ? { main, rest } : { main });
  });
});

describe('getSectionKey', () => {
  it.each([
    ['Evidencias y notas', 'evidencias-y-notas'],
    ['Bibliografía', 'bibliografia'],
    ['¿Qué sigue?', 'que-sigue'],
  ])('%s', (title, key) => {
    expect(getSectionKey(title)).toBe(key);
  });
});

describe('getReadingProgress', () => {
  it.each([
    ['before the first section', [100, 300], 500, false, [0, 0]],
    ['halfway through a section', [-50, 150], 500, false, [0.5, 0]],
    ['past a section', [-300, -100], 100, false, [1, 0.75]],
    ['past an empty section', [-10, -10, 90], 500, false, [1, 0.6, 0]],
    ['at the end of the page', [-300, 400], 500, true, [1, 1]],
    ['without sections', [], 500, false, []],
  ])('%s', (_case, tops, lastEnd, isPageEnd, expected) => {
    expect(getReadingProgress(tops, lastEnd, 50, isPageEnd)).toEqual(expected);
  });
});

describe('note pieces', () => {
  it('marks only the bold text that opens an item', () => {
    expect(
      markItemTitles(
        '<li><strong>A:</strong> x</li><li>\n<p><strong>B</strong></p></li><li>c <strong>d</strong></li>',
      ),
    ).toBe(
      '<li><strong class="note-item-title">A:</strong> x</li><li>\n<p><strong class="note-item-title">B</strong></p></li><li>c <strong>d</strong></li>',
    );
  });

  it('separates the figure and keeps the reading order', () => {
    expect(splitFigure('<p>a</p> <figure>b</figure> <p>c</p>')).toEqual({
      before: '<p>a</p>',
      figure: '<figure>b</figure>',
      after: '<p>c</p>',
    });
    expect(splitFigure('<p>a</p>')).toEqual({
      before: '<p>a</p>',
      figure: '',
      after: '',
    });
  });
});

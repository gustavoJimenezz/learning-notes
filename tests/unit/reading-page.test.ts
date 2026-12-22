import { describe, expect, it, vi } from 'vitest';
import { findActiveHeading } from '../../src/lib/active-heading';
import { copyText } from '../../src/lib/copy-text';

describe('copyText', () => {
  it('copies the whole text', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    expect(await copyText('a\n  b', () => ({ writeText }))).toBe(true);
    expect(writeText).toHaveBeenCalledWith('a\n  b');
  });

  it('reports a denied copy', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Denied'));
    expect(await copyText('a', () => ({ writeText }))).toBe(false);
  });

  it('reports a missing clipboard', async () => {
    const missing = undefined as unknown as Clipboard;
    expect(await copyText('a', () => missing)).toBe(false);
  });
});

describe('findActiveHeading', () => {
  it.each([
    ['before the first section', [100, 500, 900], false, -1],
    ['inside a section', [-300, 20, 900], false, 1],
    ['exactly on the reading line', [-300, 48, 900], false, 1],
    ['at the end of the page', [-900, 300, 500], true, 2],
    ['without sections', [], false, -1],
  ])('%s', (_case, tops, isPageEnd, expected) => {
    expect(findActiveHeading(tops, 48, isPageEnd)).toBe(expected);
  });
});

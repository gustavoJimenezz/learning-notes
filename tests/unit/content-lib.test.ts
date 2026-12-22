import type { ImageMetadata } from 'astro';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatDate } from '../../src/lib/format-date';
import { getHeroImage } from '../../src/lib/hero-image';
import { selectPosts } from '../../src/lib/posts';
import { getReadingTime } from '../../src/lib/reading-time';
import { findMisplacedSections } from '../../src/lib/sections';

afterEach(() => vi.restoreAllMocks());

describe('selectPosts', () => {
  const post = (title: string, day: string, draft = false) => ({
    data: { title, pubDate: new Date(day), draft },
  });
  const posts = [
    post('Zeta', '2026-01-10'),
    post('Borrador', '2026-03-01', true),
    post('Árbol', '2026-01-10'),
    post('Futura', '2099-01-01'),
    post('Beta', '2026-01-10'),
  ];
  const titles = (items: typeof posts) => items.map((p) => p.data.title);

  it('sorts by date and title, without drafts, whatever the input order', () => {
    const expected = ['Futura', 'Árbol', 'Beta', 'Zeta'];
    expect(titles(selectPosts(posts))).toEqual(expected);
    expect(titles(selectPosts(posts.toReversed()))).toEqual(expected);
  });

  it('can include drafts', () => {
    expect(titles(selectPosts(posts, { includeDrafts: true }))).toContain(
      'Borrador',
    );
  });
});

describe('getReadingTime', () => {
  it('never returns less than a minute', () => {
    expect(getReadingTime('')).toBe(1);
    expect(getReadingTime('palabra '.repeat(200))).toBe(1);
    expect(getReadingTime('palabra '.repeat(201))).toBe(2);
  });

  it('ignores imports, tags and link addresses', () => {
    const noise =
      'import A from "./a";\n<Figure caption="uno dos">\n[enlace](https://example.com/a-b)\n';
    expect(getReadingTime(noise + 'palabra '.repeat(199))).toBe(1);
  });
});

describe('formatDate', () => {
  it('writes the date in Spanish without shifting the day', () => {
    expect(formatDate(new Date('2026-12-21'))).toBe('21 de diciembre de 2026');
  });
});

describe('findMisplacedSections', () => {
  it('accepts ordered, partial and unknown sections', () => {
    expect(
      findMisplacedSections(
        '## Contexto\n## Otra\n### Conclusiones\n## Bibliografia',
      ),
    ).toEqual([]);
  });

  it('reports sections out of order', () => {
    expect(
      findMisplacedSections(
        '## Bibliografía\n\n## Conclusiones\n\n## Contexto',
      ),
    ).toEqual(['Conclusiones', 'Contexto']);
  });

  it('ignores headings inside code blocks', () => {
    expect(
      findMisplacedSections('```md\n## Bibliografía\n```\n\n## Contexto'),
    ).toEqual([]);
  });
});

describe('getHeroImage', () => {
  const image = { src: '/cover.png' } as ImageMetadata;
  const images = {
    '/src/assets/blog/nota/cover.png': async () => ({ default: image }),
  };
  const note = 'src/content/blog/nota.mdx';

  it('finds the image relative to the note', async () => {
    const path = '../../assets/blog/nota/cover.png';
    expect(await getHeroImage(note, path, images)).toBe(image);
  });

  it('warns and returns nothing when the file is missing', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(await getHeroImage(note, './no.png', images)).toBeUndefined();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(note));
  });

  it('does nothing without a hero image', async () => {
    const warn = vi.spyOn(console, 'warn');
    expect(await getHeroImage(note, undefined, images)).toBeUndefined();
    expect(warn).not.toHaveBeenCalled();
  });
});

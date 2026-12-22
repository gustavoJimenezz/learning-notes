import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../../src/config/site';
import { postSchema } from '../../src/lib/post-schema';

const valid = {
  title: 'Título',
  description: 'Descripción',
  pubDate: new Date('2026-01-10'),
  category: CATEGORIES[0],
  tags: ['sdd'],
};

const failingFields = (data: unknown) =>
  postSchema.safeParse(data).error?.issues.map((issue) => issue.path[0]);

describe('postSchema', () => {
  it('accepts the required data and publishes by default', () => {
    expect(postSchema.parse(valid)).toEqual({ ...valid, draft: false });
  });

  it('accepts ISO dates written as text', () => {
    const { pubDate } = postSchema.parse({ ...valid, pubDate: '2026-01-10' });
    expect(pubDate).toEqual(valid.pubDate);
  });

  it.each(['title', 'description', 'pubDate', 'category', 'tags'])(
    'rejects a note without %s',
    (field) => {
      expect(failingFields({ ...valid, [field]: undefined })).toEqual([field]);
      expect(failingFields({ ...valid, [field]: null })).toEqual([field]);
    },
  );

  it.each([
    ['title', '   '],
    ['pubDate', 2026],
    ['pubDate', 'ayer'],
    ['category', 'Inexistente'],
    ['tags', []],
    ['tags', ['sdd', 'sdd']],
    ['updatedDate', new Date('2026-01-09')],
    ['draft', 'no'],
  ])('rejects %s = %j', (field, value) => {
    expect(failingFields({ ...valid, [field]: value })).toEqual([field]);
  });

  it('requires heroImage and heroAlt together', () => {
    const heroImage = '../../assets/blog/nota/cover.png';
    expect(failingFields({ ...valid, heroImage })).toEqual(['heroAlt']);
    expect(failingFields({ ...valid, heroAlt: 'Portada' })).toEqual([
      'heroAlt',
    ]);
    expect(failingFields({ ...valid, heroImage, heroAlt: 'Portada' })).toBe(
      undefined,
    );
  });

  it('rejects unknown fields', () => {
    expect(postSchema.safeParse({ ...valid, titulo: 'x' }).success).toBe(false);
  });
});

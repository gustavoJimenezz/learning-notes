import { z } from 'astro/zod';
import { CATEGORIES } from '../config/site';

const text = z.string().trim().min(1, 'Must not be empty');

// `z.coerce.date()` alone turns an empty value into 1970, so only real dates
// and ISO strings reach it.
const date = z
  .union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}/)], {
    error: 'Must be a date (YYYY-MM-DD)',
  })
  .pipe(z.coerce.date());

export const postSchema = z
  .strictObject({
    title: text,
    description: text,
    pubDate: date,
    updatedDate: date.optional(),
    category: z.enum(CATEGORIES),
    tags: z
      .array(text)
      .min(1, 'At least one tag is required')
      .refine((tags) => new Set(tags).size === tags.length, {
        error: 'Tags must not be repeated',
      }),
    /** Path relative to the note, e.g. ../../assets/blog/<slug>/cover.png */
    heroImage: text.optional(),
    heroAlt: text.optional(),
    draft: z.boolean().default(false),
  })
  .refine((post) => !post.updatedDate || post.updatedDate >= post.pubDate, {
    path: ['updatedDate'],
    error: 'Must not be earlier than pubDate',
  })
  .refine((post) => !post.heroImage === !post.heroAlt, {
    path: ['heroAlt'],
    error: 'heroImage and heroAlt must be defined together',
  });

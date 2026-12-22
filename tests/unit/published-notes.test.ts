import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { AUTHOR, SITE } from '../../src/config/site';
import { findMisplacedSections } from '../../src/lib/sections';

const NOTES = join(import.meta.dirname, '../../src/content/blog');
const notes = readdirSync(NOTES, { recursive: true, encoding: 'utf8' }).filter(
  (file) => file.endsWith('.mdx'),
);

it.each(notes)('%s keeps its sections in order', (file) => {
  expect(
    findMisplacedSections(readFileSync(join(NOTES, file), 'utf8')),
  ).toEqual([]);
});

it('has no placeholder left in the site data', () => {
  expect(JSON.stringify([SITE, AUTHOR])).not.toMatch(/pendiente|placeholder/i);
});

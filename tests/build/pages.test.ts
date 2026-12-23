import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AUTHOR, CATEGORIES, SITE } from '../../src/config/site';
import { buildSite, type BuildResult } from './build-site';

let valid: BuildResult;
let empty: BuildResult;

beforeAll(async () => {
  [valid, empty] = await Promise.all([buildSite('valid'), buildSite('empty')]);
}, 60_000);

afterAll(() => Promise.all([valid?.remove(), empty?.remove()]));

const page = (build: BuildResult, path: string) =>
  readFile(join(build.outDir, path), 'utf8');

const meta = (html: string, name: string) =>
  html.match(
    new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`),
  )?.[1];

describe('home page', () => {
  it('introduces the author and the blog', async () => {
    const html = await page(valid, 'index.html');
    for (const text of [
      SITE.name,
      SITE.tagline,
      AUTHOR.name,
      AUTHOR.role ?? '',
      AUTHOR.bio,
    ]) {
      expect(html).toContain(text);
    }
    for (const { url } of AUTHOR.profiles) expect(html).toContain(url);
  });

  it('lists every published note with its data and link', async () => {
    const html = await page(valid, 'index.html');
    const cards = html.match(/<article[\s\S]*?<\/article>/g) ?? [];
    expect(cards).toHaveLength(3);
    expect(cards[0]).toContain('href="/learning-notes/notes/breve/"');
    expect(cards[1]).toContain('href="/learning-notes/notes/capturas/"');
    expect(cards[2]).toContain('href="/learning-notes/notes/completa/"');
    for (const text of [
      'Nota de prueba.',
      '10 de enero de 2026',
      CATEGORIES[0],
      'prueba',
    ]) {
      expect(cards[0]).toContain(text);
    }
    expect(html).not.toContain('Borrador');
  });

  it('says so when there are no notes', async () => {
    expect(empty.exitCode, empty.output).toBe(0);
    const html = await page(empty, 'index.html');
    expect(html).toContain('Todavía no hay notas publicadas.');
    expect(html).not.toContain('<article');
  });
});

describe('404 page', () => {
  it('explains the problem and links to the home page', async () => {
    const html = await page(empty, '404.html');
    expect(html).toContain('Página no encontrada');
    expect(html).toMatch(
      /<main[\s\S]*href="\/learning-notes\/"[\s\S]*<\/main>/,
    );
    expect(meta(html, 'robots')).toBe('noindex');
  });
});

describe('every page', () => {
  it.each(['index.html', '404.html', 'notes/breve/index.html'])(
    '%s has header, theme control and footer',
    async (path) => {
      const html = await page(valid, path);
      expect(html).toMatch(
        /<header[\s\S]*href="\/learning-notes\/"[\s\S]*<\/header>/,
      );
      expect(html).toMatch(/<header[\s\S]*data-theme-toggle[\s\S]*<\/header>/);
      // The button only shows an icon, so its name must be in the markup.
      expect(html).toMatch(
        /<button[^>]*data-theme-toggle[^>]*aria-label="Cambiar tema"/,
      );
      expect(html).toMatch(/<footer[\s\S]*<\/footer>/);
    },
  );

  it('offers title, description and an absolute image when shared', async () => {
    const html = await page(valid, 'notes/breve/index.html');
    expect(meta(html, 'og:title')).toBe('Breve');
    expect(meta(html, 'og:description')).toBe('Nota de prueba.');
    const url = 'https://notas.example.com/learning-notes/notes/breve/';
    expect(meta(html, 'og:url')).toBe(url);
    expect(html).toContain(`<link rel="canonical" href="${url}"`);
    const image = new URL(meta(html, 'og:image') ?? '');
    expect(image.origin).toBe('https://notas.example.com');
    // The server adds the base path; the files in dist/ do not include it.
    expect(image.pathname).toMatch(/^\/learning-notes\//);
    const file = image.pathname.replace('/learning-notes/', '');
    await expect(page(valid, file)).resolves.toBeTruthy();
  });

  it.each(['index.html', '404.html', 'notes/completa/index.html'])(
    '%s keeps its links and assets under the base path',
    async (path) => {
      const html = await page(valid, path);
      // Attributes, each srcset candidate and the font files in the styles.
      const urls = [
        ...html.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g),
        ...html.matchAll(/url\(["']?(\/[^"')]+)/g),
      ].flatMap(([, value]) =>
        value.split(',').map((candidate) => candidate.trim()),
      );
      expect(urls.length).toBeGreaterThan(0);
      expect(urls.filter((url) => !url.startsWith('/learning-notes/'))).toEqual(
        [],
      );
    },
  );
});

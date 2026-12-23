import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AUTHOR, CATEGORIES } from '../../src/config/site';
import { buildSite, type BuildResult } from './build-site';

let site: BuildResult;
let full: string;
let brief: string;

beforeAll(async () => {
  site = await buildSite('valid');
  const read = (id: string) =>
    readFile(join(site.outDir, `notas/${id}/index.html`), 'utf8');
  [full, brief] = await Promise.all([read('completa'), read('breve')]);
}, 60_000);

afterAll(() => site?.remove());

const bar = (html: string) =>
  html.match(/<nav[^>]*data-reading-bar[\s\S]*?<\/nav>/)?.[0];

describe('full note', () => {
  it('shows its data and hero image', () => {
    const header = full.match(
      /<article>\s*<header[^>]*>[\s\S]*?<\/header>/,
    )?.[0];
    for (const text of [
      'Completa',
      AUTHOR.name,
      '10 de enero de 2026',
      'min de lectura',
      CATEGORIES[0],
      'completa',
      'alt="Portada de prueba"',
    ]) {
      expect(header).toContain(text);
    }
    expect(full).toContain(
      'property="og:image:alt" content="Portada de prueba"',
    );
  });

  it('links every section from the index, even with repeated titles', () => {
    const ids = [...(bar(full) ?? '').matchAll(/href="#([^"]+)"/g)].map(
      ([, id]) => id,
    );
    expect(ids).toHaveLength(5);
    expect(new Set(ids).size).toBe(5);
    for (const id of ids) expect(full).toContain(`id="${id}"`);
  });

  it('groups every section with its content', () => {
    const keys = [...full.matchAll(/<section data-section="([^"]+)"/g)];
    expect(keys.map(([, key]) => key)).toEqual([
      'contexto',
      'evidencias-y-notas',
      'conclusiones',
      'conclusiones',
      'bibliografia',
    ]);
    expect(full).toMatch(
      /<section data-section="bibliografia">\s*<h2[^>]*>Bibliografía<\/h2>[\s\S]*Autor, A\.[\s\S]*?<\/section>/,
    );
  });

  it('renders captures, comparisons, code, quotes, callouts and tables', () => {
    expect(full).toMatch(/<figcaption[^>]*>\s*Pie de la captura\.\s*</);
    expect(full).toContain('[Captura no disponible: Pantalla anterior]');
    expect(full).toContain('Pie de la captura ausente.');
    expect(full).toContain('alt="Pantalla nueva"');
    expect(full).toMatch(/Antes\s*<[\s\S]*Después\s*</);
    expect(full).toMatch(/data-code-block[\s\S]*data-copy[\s\S]*<pre/);
    expect(full).toContain('<blockquote>');
    expect(full).toContain('Un texto destacado.');
    expect(full).toMatch(/role="region"[^>]*>\s*<table/);
  });

  it('puts a text beside its capture, even if the file is missing', () => {
    const split = full.match(
      /Texto junto a la captura\.<\/p>\s*<\/div>\s*<div[^>]*>\s*(<figure[\s\S]*?<\/figure>)/,
    )?.[1];
    expect(split).toContain('[Captura no disponible: Captura junto al texto]');
    expect(split).toContain('Pie junto al texto.');
  });

  it('renders columns of items and of paragraphs', () => {
    const columns = full.match(/<div[^>]*note-columns[\s\S]*?<\/div>/g) ?? [];
    expect(columns).toHaveLength(2);
    expect(columns[0]).toContain(
      '<strong class="note-item-title">Primera:</strong>',
    );
    expect(columns[0]).toContain('con <strong>negrita</strong>');
    expect(columns[1]).toMatch(/<p>Primer[\s\S]*<p>Segundo/);
  });

  it('renders every step as part of one numbered list', () => {
    const steps = full.match(/<div[^>]*note-steps[\s\S]*?<\/ol>/)?.[0];
    expect(steps?.match(/<li>/g)).toHaveLength(5);
    expect(steps).toContain('<strong class="note-item-title">Uno:</strong>');
  });

  it('stacks captures and keeps every caption', () => {
    const stack = full.match(
      /<div[^>]*note-stack[\s\S]*?<\/div>\s*<blockquote/,
    );
    expect(stack?.[0]).toContain('alt="Primera apilada"');
    expect(stack?.[0]).toContain('Pie de la primera.');
    expect(stack?.[0]).toContain('[Captura no disponible: Segunda apilada]');
    expect(stack?.[0]).toContain('Pie de la segunda.');
  });

  it('shows the source of a quote apart', () => {
    expect(full).toMatch(/“Otra cita\.”\s*<cite[^>]*>\s*— Autora \(2026\)/);
  });

  it('opens with the highlighted summary', () => {
    expect(full).toMatch(
      /<div class="note">\s*<div[^>]*aria-label="Resumen"[^>]*>\s*<p>Resumen de la nota de prueba\.<\/p>/,
    );
  });

  it('ends with the author card', () => {
    const card = full.match(
      /<section[^>]*aria-label="Sobre el autor"[\s\S]*?<\/section>/,
    )?.[0];
    for (const text of [AUTHOR.name, AUTHOR.role ?? '', AUTHOR.bio]) {
      expect(card).toContain(text);
    }
  });
});

describe('brief note', () => {
  it('leaves out everything it does not have', () => {
    expect(brief).toContain('Una nota sin secciones.');
    expect(bar(brief)).toBeUndefined();
    expect(brief).not.toMatch(
      /<figure|<img|note-summary|data-code-block|<h2|data-section|note-wide/,
    );
  });
});

describe('draft', () => {
  it('leaves no trace in the published site, not even its images', async () => {
    const files = await readdir(site.outDir, { recursive: true });
    expect(files.filter((file) => /borrador|secreta/.test(file))).toEqual([]);
  });
});

import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildSite, type BuildResult } from './build-site';

const SETS = ['valid', 'invalid-data', 'missing-alt', 'duplicate'] as const;
let results: Record<(typeof SETS)[number], BuildResult>;

beforeAll(async () => {
  const builds = await Promise.all(
    SETS.map(async (set) => [set, await buildSite(set)] as const),
  );
  results = Object.fromEntries(builds) as typeof results;
}, 60_000);

afterAll(() =>
  Promise.all(Object.values(results).map((result) => result.remove())),
);

describe('build with valid notes', () => {
  it('publishes notes, but not drafts', () => {
    const { exitCode, outDir, output } = results.valid;
    expect(exitCode, output).toBe(0);
    expect(existsSync(join(outDir, 'notas/breve/index.html'))).toBe(true);
    expect(existsSync(join(outDir, 'notas/borrador'))).toBe(false);
  });

  it('warns about a missing capture and shows its alternative text', async () => {
    const { outDir, output } = results.valid;
    const html = await readFile(
      join(outDir, 'notas/capturas/index.html'),
      'utf8',
    );
    expect(output).toMatch(/capturas\.mdx: image not found: .*no-existe\.png/);
    expect(html).toContain('[Captura no disponible: Captura ausente]');
    expect(html).toMatch(/<img[^>]+\.webp[^>]+alt="Captura presente"/);
    expect(html).toContain('Texto posterior.');
  });
});

describe('build with broken notes', () => {
  it('stops on invalid data, even in a draft', () => {
    const { exitCode, output } = results['invalid-data'];
    expect(exitCode).not.toBe(0);
    expect(output).toContain('sin-categoria.mdx');
    expect(output).toContain('category');
  });

  it('stops on a capture without alternative text', () => {
    const { exitCode, output } = results['missing-alt'];
    expect(exitCode).not.toBe(0);
    expect(output).toMatch(/sin-alt\.mdx: image without alternative text/);
  });

  it('stops when two notes share an address, naming both', () => {
    const { exitCode, output } = results.duplicate;
    expect(exitCode).not.toBe(0);
    expect(output).toContain('blog/repetida.mdx');
    expect(output).toContain('blog/repetida/index.mdx');
  });
});

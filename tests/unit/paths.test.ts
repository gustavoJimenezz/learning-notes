import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

// Vitest does not apply the base of the Astro config; the build tests cover it.
it.each([
  ['/learning-notes', '/learning-notes/', '/learning-notes/notes/breve/'],
  ['/learning-notes/', '/learning-notes/', '/learning-notes/notes/breve/'],
  ['/', '/', '/notes/breve/'],
])('builds internal links from the base "%s"', async (base, home, note) => {
  vi.stubEnv('BASE_URL', base);
  const { homePath, notePath } = await import('../../src/lib/paths');
  expect(homePath()).toBe(home);
  expect(notePath('breve')).toBe(note);
});

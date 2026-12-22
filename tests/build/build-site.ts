import { execFile } from 'node:child_process';
import {
  cp,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { CATEGORIES } from '../../src/config/site';

const ROOT = resolve(import.meta.dirname, '../..');
const FIXTURES = join(ROOT, 'tests/fixtures');
const TEMP_DIR = join(ROOT, '.tmp');

export interface BuildResult {
  exitCode: number;
  output: string;
  outDir: string;
  remove: () => Promise<void>;
}

/** Builds a temporary copy of the real project whose notes are the given fixture set. */
export async function buildSite(fixtureSet: string): Promise<BuildResult> {
  await mkdir(TEMP_DIR, { recursive: true });
  const site = await mkdtemp(join(TEMP_DIR, `${fixtureSet}-`));
  const notes = join(site, 'src/content/blog');

  await cp(join(ROOT, 'src'), join(site, 'src'), {
    recursive: true,
    filter: (path) => !path.endsWith('.mdx'),
  });
  for (const file of ['astro.config.mjs', 'package.json', 'tsconfig.json']) {
    await cp(join(ROOT, file), join(site, file));
  }
  await cp(join(FIXTURES, fixtureSet), notes, { recursive: true });
  await cp(join(FIXTURES, 'assets'), join(site, 'src/assets/blog/fixture'), {
    recursive: true,
  });
  // Reuse downloaded fonts instead of requesting them on every build.
  const fonts = 'node_modules/.astro/fonts';
  if (existsSync(join(ROOT, fonts))) {
    await cp(join(ROOT, fonts), join(site, fonts), { recursive: true });
  }

  for (const name of await readdir(notes, { recursive: true })) {
    if (!name.endsWith('.mdx')) continue;
    const path = join(notes, name);
    const source = await readFile(path, 'utf8');
    await writeFile(path, source.replace('FIXTURE_CATEGORY', CATEGORIES[0]));
  }

  // Vitest sets NODE_ENV and Vite variables that would change the build.
  const { PATH, HOME } = process.env;
  return new Promise((done) => {
    execFile(
      process.execPath,
      [join(ROOT, 'node_modules/astro/bin/astro.mjs'), 'build'],
      {
        cwd: site,
        env: {
          PATH,
          HOME,
          APP_DOMAIN: 'notas.example.com',
          ASTRO_TELEMETRY_DISABLED: '1',
        } as unknown as NodeJS.ProcessEnv,
      },
      (error, stdout, stderr) =>
        done({
          exitCode: error ? Number(error.code ?? 1) : 0,
          output: stdout + stderr,
          outDir: join(site, 'dist'),
          remove: () => rm(site, { recursive: true, force: true }),
        }),
    );
  });
}

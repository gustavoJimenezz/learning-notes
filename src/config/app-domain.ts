import { existsSync } from 'node:fs';
import type { AstroIntegration } from 'astro';

const LOCAL_URL = 'http://localhost:4321';
const LABEL = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;

/** Turns a bare domain into the public site URL, or throws naming the variable. */
export function getSiteUrl(domain: string | undefined): string {
  const value = domain?.trim().toLowerCase() ?? '';
  if (!value) {
    throw new Error(
      'APP_DOMAIN is not defined. Set it in .env (see .env.example), e.g. APP_DOMAIN=notas.example.com',
    );
  }

  const labels = value.split('.');
  const isValid =
    value.length <= 253 &&
    labels.length > 1 &&
    labels.every((label) => LABEL.test(label));
  if (!isValid) {
    throw new Error(
      `APP_DOMAIN is not valid: "${domain}". Use a domain without protocol, port or path, e.g. notas.example.com`,
    );
  }

  return `https://${value}`;
}

/** Sets `site` from APP_DOMAIN. Only builds require it; other commands use the local URL. */
export function appDomain(): AstroIntegration {
  return {
    name: 'app-domain',
    hooks: {
      'astro:config:setup': ({ command, updateConfig }) => {
        if (command !== 'build') {
          updateConfig({ site: LOCAL_URL });
          return;
        }
        // Variables already set in the environment take precedence over .env.
        if (existsSync('.env')) process.loadEnvFile('.env');
        updateConfig({ site: getSiteUrl(process.env.APP_DOMAIN) });
      },
    },
  };
}

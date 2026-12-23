import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { appDomain } from './src/config/app-domain.ts';
import { checkCaptures } from './src/plugins/check-captures.ts';
import { wrapSections } from './src/plugins/wrap-sections.ts';

export default defineConfig({
  output: 'static',
  // Path of the domain where the server publishes dist/.
  base: '/learning-notes',
  // Two notes with the same address must stop the build.
  prerenderConflictBehavior: 'error',
  integrations: [appDomain(), mdx()],
  markdown: {
    processor: satteri({
      mdastPlugins: [checkCaptures],
      hastPlugins: [wrapSections],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-high-contrast',
      },
      defaultColor: 'light-dark()',
    },
  },
  // Downloaded at build time and served from the site itself.
  fonts: [
    {
      name: 'Source Serif 4',
      cssVariable: '--font-source-serif',
      provider: fontProviders.google(),
      weights: [400, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.google(),
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      provider: fontProviders.google(),
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});

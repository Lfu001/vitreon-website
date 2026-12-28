import {readFileSync} from 'node:fs';
import type {Config, Plugin} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import tailwind from '@tailwindcss/postcss';
import {themes} from 'prism-react-renderer';
import {version} from './release.json';

const locales = ['en'];

function tailwindPlugin(): Plugin {
  return {
    name: 'tailwind',
    configurePostCss(options) {
      options.plugins.push(tailwind());
      return options;
    },
  };
}

if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_GIT_COMMIT_REF !== 'main') {
  throw new Error('Vercel production builds require the main branch.');
}
if (!version) throw new Error('Set the Vitreon version in release.json.');
const local = !process.env.VERCEL && process.env.VITREON_LOCAL_API === '1'
  ? '.preview/' + readFileSync('.preview/revision', 'utf8').trim() + '/static'
  : null;
const api = local ? '/api/vitreon/' : `https://docs.rs/vitreon/${version}/vitreon/`;

const deploymentHost = process.env.VERCEL_ENV === 'production'
  ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  : process.env.VERCEL_URL;

export default {
  title: 'Vitreon',
  tagline: 'An embedded relational database with typed queries',
  url: process.env.SITE_URL || (deploymentHost ? `https://${deploymentHost}` : 'http://localhost:3000'),
  baseUrl: '/',
  trailingSlash: true,
  staticDirectories: local ? ['static', local] : ['static'],
  favicon: 'mark.svg',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  customFields: {api},
  i18n: {defaultLocale: 'en', locales},
  plugins: [tailwindPlugin],
  presets: [['classic', {
    blog: false,
    docs: {sidebarPath: './sidebars.ts'},
    theme: {customCss: './src/css/site.css'},
    sitemap: false,
  } satisfies Options]],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'Vitreon',
      logo: {src: 'mark.svg', alt: ''},
      items: [
        {label: 'Docs', to: '/docs/getting-started/', position: 'right'},
        {label: 'Examples', href: 'https://github.com/Lfu001/vitreon-examples', position: 'right'},
        // Rustdoc is a static directory outside the Docusaurus router.
        ...(local ? [{
          type: 'html',
          position: 'right' as const,
          value: '<a class="navbar__link" href="/api/vitreon/">API reference</a>',
        }] : [{label: 'API reference', href: api, position: 'right' as const}]),
        ...(locales.length > 1 ? [{type: 'localeDropdown', position: 'right' as const}] : []),
      ],
    },
    prism: {theme: themes.nightOwl, darkTheme: themes.nightOwl, additionalLanguages: ['rust', 'toml', 'bash']},
  } satisfies ThemeConfig,
} satisfies Config;

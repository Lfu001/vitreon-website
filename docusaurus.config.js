const {existsSync, readFileSync} = require('node:fs');
const {themes} = require('prism-react-renderer');
const {version, examplesUrl} = require('./release.json');
if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_GIT_COMMIT_REF !== 'main') {
  throw new Error('Vercel production builds require the main branch.');
}
const local = !process.env.VERCEL && existsSync('.preview/revision') && !version
  ? '.preview/' + readFileSync('.preview/revision', 'utf8').trim() + '/static'
  : null;
const api = version ? `https://docs.rs/vitreon/${version}/vitreon/`
  : local ? '/api/vitreon/' : null;

const deploymentHost = process.env.VERCEL_ENV === 'production'
  ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  : process.env.VERCEL_URL;

module.exports = {
  title: 'Vitreon',
  tagline: 'An embedded relational database with typed queries',
  url: process.env.SITE_URL || (deploymentHost ? `https://${deploymentHost}` : 'http://localhost:3000'),
  baseUrl: '/',
  trailingSlash: true,
  staticDirectories: local ? ['static', local] : ['static'],
  favicon: 'mark.svg',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  customFields: {api, version, examplesUrl},
  presets: [['classic', {
    blog: false,
    docs: {sidebarPath: require.resolve('./sidebars.js')},
    theme: {customCss: require.resolve('./src/css/site.css')},
    sitemap: false,
  }]],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'Vitreon',
      logo: {src: 'mark.svg', alt: ''},
      items: [
        {label: 'Guide', to: '/docs/getting-started/', position: 'right'},
        {label: 'Examples', to: '/docs/examples/', position: 'right'},
        ...(api ? [{
          type: 'html',
          position: 'right',
          value: `<a class="navbar__link" href="${api}">API reference</a>`,
        }] : []),
      ],
    },
    prism: {theme: themes.nightOwl, darkTheme: themes.nightOwl, additionalLanguages: ['rust', 'toml', 'bash']},
  },
};

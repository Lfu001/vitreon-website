const {existsSync, readFileSync} = require('node:fs');
const {themes} = require('prism-react-renderer');
const {version, examplesUrl} = require('./release.json');
const local = existsSync('.preview/revision') && !version
  ? '.preview/' + readFileSync('.preview/revision', 'utf8').trim() + '/static'
  : null;
const api = version ? `https://docs.rs/vitreon/${version}/vitreon/`
  : local ? '/api/vitreon/' : null;

module.exports = {
  title: 'Vitreon',
  tagline: 'An embedded relational database with typed queries',
  url: process.env.SITE_URL || 'http://localhost:3000',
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

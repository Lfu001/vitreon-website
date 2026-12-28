import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {load} from 'cheerio';

const origin = 'https://preview.invalid';
const pages: string[] = [];
const locales = readdirSync('build').filter(dir => existsSync(join('build', dir, 'docs')));
for (const prefix of ['', ...locales]) {
  pages.push(join(prefix, 'index.html'));
  const docs = join(prefix, 'docs');
  for (const file of readdirSync(join('build', docs), {encoding: 'utf8', recursive: true})) {
    if (file.endsWith('.html')) pages.push(join(docs, file));
  }
}
const failures = new Set<string>();
const ids = new Map<string, Set<string>>();
let count = 0;
for (const page of pages) {
  const $ = load(readFileSync(join('build', page)));
  for (const element of $('a[href],img[src],script[src],link[rel="stylesheet"]').toArray()) {
    const href = element.attribs.href ?? element.attribs.src;
    const url = new URL(href, origin + '/' + page);
    if (url.origin !== origin) continue;
    const path = join('build', decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
    const fragment = decodeURIComponent(url.hash.slice(1));
    if (!existsSync(path)) {
      failures.add(page + ' → ' + href);
    } else if (fragment && path.endsWith('.html')) {
      if (!ids.has(path)) {
        const html = load(readFileSync(path));
        ids.set(path, new Set(html('[id]').toArray().map(node => node.attribs.id)));
      }
      if (!ids.get(path)?.has(fragment)) failures.add(page + ' → ' + href);
    }
    count++;
  }
}
if (failures.size) throw Error([...failures].join('\n'));
console.log(`Verified ${count} links and assets across ${pages.length} pages`);

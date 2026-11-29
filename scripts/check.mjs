// Reads the built site (`dist/`) and refuses what the rules of the site forbid. Runs before every
// publication (the workflow) and before every commit. Each failure names the page and the reason.
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';
import { bodyHash, frontValue, splitFrontmatter, walk } from './lib.mjs';

const rules = JSON.parse(readFileSync('src/site.rules.json', 'utf8'));
const DIST = 'dist';
const failures = [];
const fail = (page, reason) => failures.push(`${page}: ${reason}`);

if (!existsSync(DIST)) {
  console.error('dist/ does not exist: run the build first');
  process.exit(2);
}

const files = walk(DIST, '.html');
const urlOf = (file) => '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');
const pages = new Map(files.map((f) => [urlOf(f), parse(readFileSync(f, 'utf8'))]));
const exists = (path) => pages.has(path) || existsSync(join(DIST, decodeURIComponent(path)));
const sameOrigin = (url) => url.startsWith('/') && !url.startsWith('//');

// Text a visitor reads: scripts, styles and data blocks are not text.
function visibleText(root, selector = 'body') {
  const node = parse(root.querySelector(selector)?.toString() ?? '');
  for (const n of node.querySelectorAll('script, style')) n.remove();
  return node;
}

const indexable = new Set();
for (const [url, root] of pages) {
  const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
  const noindex = robots.includes('noindex');
  if (!noindex) indexable.add(url);

  if (root.querySelector('html')?.getAttribute('lang') === undefined) fail(url, 'no lang attribute');
  const h1 = root.querySelectorAll('h1');
  if (h1.length !== 1) fail(url, `${h1.length} h1 elements (one is required)`);

  const title = root.querySelector('title')?.text.trim() ?? '';
  if (title.length < 10 || title.length > 75) fail(url, `title has ${title.length} characters (10 to 75)`);
  const description = root.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  if (!noindex && (description.length < 70 || description.length > 165)) fail(url, `description has ${description.length} characters (70 to 165)`);

  if (!noindex) {
    const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute('href');
    if (canonical !== rules.origin + url) fail(url, `canonical is ${canonical}, expected ${rules.origin + url}`);
  }

  for (const s of root.querySelectorAll('script')) {
    const type = s.getAttribute('type');
    if (type === 'application/ld+json') {
      try {
        JSON.parse(s.text);
      } catch {
        fail(url, 'structured data does not parse');
      }
    } else if (!rules.scriptPages.includes(url)) fail(url, 'script on a page that is not a tool');
    else if (s.getAttribute('src') && !sameOrigin(s.getAttribute('src'))) fail(url, `script from another origin: ${s.getAttribute('src')}`);
  }

  // Nothing is loaded from another origin: no font, image, style or frame.
  const loads = [
    ...root.querySelectorAll('img, iframe, video, audio, embed').map((n) => n.getAttribute('src')),
    ...root.querySelectorAll('source, img').flatMap((n) => (n.getAttribute('srcset') ?? '').split(',').map((x) => x.trim().split(' ')[0])),
    ...root.querySelectorAll('link[rel="stylesheet"], link[rel="icon"], link[rel="apple-touch-icon"], link[rel="preload"]').map((n) => n.getAttribute('href')),
  ].filter(Boolean);
  for (const src of loads) {
    if (!sameOrigin(src)) fail(url, `loads from another origin: ${src}`);
    else if (!exists(src)) fail(url, `loads a file that does not exist: ${src}`);
  }
  for (const img of root.querySelectorAll('img')) if (img.getAttribute('alt') === undefined) fail(url, 'image without alt');

  // Every internal link and anchor leads somewhere.
  const ids = new Set(root.querySelectorAll('[id]').map((n) => n.getAttribute('id')));
  for (const a of root.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      if (href.length > 1 && !ids.has(href.slice(1))) fail(url, `anchor ${href} does not exist on the page`);
    } else if (sameOrigin(href)) {
      const [path, hash] = href.split('#');
      const target = path.split('?')[0];
      if (!exists(target) && !exists(target + '/')) fail(url, `link to ${href}, which is not built`);
      else if (!target.endsWith('/') && pages.has(target + '/') ) { /* the old address of a page: the host redirects it */ }
      if (hash && pages.has(target) && !pages.get(target).querySelector(`[id="${hash}"]`)) fail(url, `link to ${href}: the anchor does not exist`);
    } else if (href.includes(rules.trialHost + '/trial') && !/[?&]src=site-[a-z0-9-]+/.test(href)) {
      fail(url, `trial link without ?src=site-…: ${href}`);
    } else if (href.startsWith('http://')) fail(url, `link without https: ${href}`);
  }

  // Words the site does not say. A sentence that must name one carries data-allow="<key>".
  const body = visibleText(root);
  const allowed = new Set(body.querySelectorAll('[data-allow]').map((n) => n.getAttribute('data-allow')));
  const text = body.text.replace(/\s+/g, ' ');
  const head = `${title} ${description}`;
  if (rules.longDash && /—| – /.test(text + head)) fail(url, 'long dash in the text');
  for (const f of rules.forbidden) {
    if (allowed.has(f.key)) continue;
    const m = new RegExp(f.pattern, f.flags ?? 'i').exec(text + ' ' + head);
    if (m) fail(url, `says "${m[0]}" (rule: ${f.key})`);
  }
  // Words that bring the search and are not the correct term: only in the title, the description,
  // the h1 and the first paragraph, never in the rest of the page.
  for (const f of rules.onlyInOpening) {
    const rest = parse(body.toString());
    rest.querySelector('h1')?.remove();
    rest.querySelector('.lede')?.remove();
    for (const n of rest.querySelectorAll('header, footer, nav, blockquote, .sources, [data-allow]')) n.remove();
    const m = new RegExp(f.pattern, f.flags ?? 'i').exec(rest.text);
    if (m) fail(url, `"${m[0]}" outside the title and the first paragraph (rule: ${f.key})`);
  }

  // A guide page shows where each rule comes from and who reviewed it.
  if (url.startsWith(rules.guideBase) && url !== rules.guideBase) {
    if (root.querySelectorAll('.sources a[href^="https://"]').length === 0) fail(url, 'guide page without a source');
    if (!noindex && !root.querySelector('.reviewed time')) fail(url, 'published guide page without the review date');
    if (root.querySelectorAll('.prose blockquote').length === 0) fail(url, 'guide page without a quoted rule');
  }
}

// The sitemap lists exactly the pages a search engine may index.
const sitemap = existsSync(join(DIST, 'sitemap.xml')) ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8') : '';
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(rules.origin, '')));
for (const url of indexable) if (!listed.has(url) && url !== '/404.html') fail(url, 'indexable page missing from the sitemap');
for (const url of listed) if (!indexable.has(url)) fail(url, 'in the sitemap, but not built or not indexable');

// An approved page that changed after the approval is a draft again.
for (const file of walk('src/content', '.md')) {
  const { front, body } = splitFrontmatter(readFileSync(file, 'utf8'));
  if (frontValue(front, 'status') !== 'approved') continue;
  if (frontValue(front, 'approvedHash') !== bodyHash(body)) fail(file, 'approved, and the text changed after the approval: approve it again');
  if (!frontValue(front, 'reviewed')) fail(file, 'approved without the review date');
}

if (failures.length > 0) {
  console.error(failures.map((f) => `✗ ${f}`).join('\n'));
  console.error(`\n${failures.length} problem(s) in ${pages.size} page(s).`);
  process.exit(1);
}
console.log(`✓ ${pages.size} page(s) checked, ${indexable.size} indexable, ${listed.size} in the sitemap.`);

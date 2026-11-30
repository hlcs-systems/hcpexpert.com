// Reads the built site (`dist/`) and refuses what the rules of the site forbid. Runs before every
// publication (the workflow) and before every commit. Each failure names the page and the reason.
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';
import { frontValue, reviewHash, splitFrontmatter, walk } from './lib.mjs';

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

  // Nothing is loaded from another origin: no font, image, style, frame, form target or CSS import.
  // Every attribute that makes a browser fetch or post is read, on every element, so a new tag
  // cannot slip past a list of tag names.
  const LOADING = ['src', 'data', 'poster', 'action', 'formaction', 'background', 'ping', 'manifest'];
  const loads = [];
  for (const el of root.querySelectorAll('*')) {
    if (el.tagName === 'A') continue; // a link is followed by a person, not loaded by the page
    for (const attr of LOADING) if (el.getAttribute(attr)) loads.push(el.getAttribute(attr));
    for (const attr of ['srcset', 'imagesrcset']) for (const part of (el.getAttribute(attr) ?? '').split(',')) if (part.trim()) loads.push(part.trim().split(/\s+/)[0]);
    if (el.getAttribute('srcdoc') !== undefined) fail(url, 'srcdoc on a frame');
    if (el.tagName === 'LINK') {
      const rel = el.getAttribute('rel') ?? '';
      const href = el.getAttribute('href') ?? '';
      // canonical and sitemap name an address of this site in full; everything else is fetched.
      if (rel === 'canonical' || rel === 'sitemap' || rel === 'alternate') {
        if (!href.startsWith(rules.origin + '/')) fail(url, `link rel="${rel}" to another origin: ${href}`);
      } else loads.push(href);
    }
    const style = el.getAttribute('style');
    if (style && /url\(|@import/i.test(style)) fail(url, `inline style that loads a resource: ${style.slice(0, 60)}`);
    if (el.tagName === 'META' && (el.getAttribute('http-equiv') ?? '').toLowerCase() === 'refresh' && !rules.redirectPages?.includes(url)) fail(url, 'meta refresh on a page that is not a declared redirect');
  }
  for (const st of root.querySelectorAll('style')) if (/url\(\s*['"]?(https?:)?\/\/|@import/i.test(st.text)) fail(url, 'style block that loads from another origin');
  for (const src of loads) {
    if (!sameOrigin(src)) fail(url, `loads from another origin: ${src}`);
    else if (!exists(src.split('?')[0].split('#')[0])) fail(url, `loads a file that does not exist: ${src}`);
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
    } else if (!/^(https:\/\/|mailto:|tel:)/.test(href)) {
      // Only https, e-mail and telephone leave the site: no http, no javascript:, no data:, no "//host".
      fail(url, `link with a scheme that is not allowed: ${href.slice(0, 80)}`);
    } else if (href.includes(rules.trialHost + '/trial') && !/[?&]src=site-[a-z0-9-]+/.test(href)) {
      fail(url, `trial link without ?src=site-…: ${href}`);
    }
  }

  // Words the site does not say. A sentence that must name one (to say we do NOT claim it) carries
  // data-allow="<key>": the exemption covers that element and that rule only, never the rest of the
  // page, and never the title or the description.
  const body = visibleText(root);
  const text = body.text.replace(/\s+/g, ' ');
  const head = `${title} ${description}`;
  if (rules.longDash && /—| – /.test(text + head)) fail(url, 'long dash in the text');
  // A page can lift an opening-only rule for its whole text (the word is its subject). A forbidden word is
  // lifted one sentence at a time, never by the page.
  // Every exemption on the page is read with the selector the rules below use, so nothing is lifted
  // that was not checked here: the page-wide one sits on the text wrapper of the layout and names an
  // opening-only rule; any other is one short inline phrase, never a block or a container of blocks.
  const INLINE = new Set(['SPAN', 'EM', 'STRONG', 'Q', 'CITE']);
  const known = new Set([...rules.forbidden, ...rules.onlyInOpening].map((f) => f.key));
  for (const n of body.querySelectorAll('[data-allow]')) {
    const key = n.getAttribute('data-allow');
    if (!known.has(key)) fail(url, `exemption from a rule that does not exist: ${key}`);
    else if (n.classList.contains('prose')) {
      if (!rules.onlyInOpening.some((f) => f.key === key)) fail(url, `page-wide exemption from a rule that cannot be lifted for a page: ${key}`);
    } else if (!INLINE.has(n.tagName) || n.querySelector('p, li, div, table, blockquote, h1, h2, h3, h4') || n.text.length > 240) {
      fail(url, `exemption (${key}) wider than one short inline phrase`);
    }
  }
  for (const f of rules.forbidden) {
    const scoped = parse(body.toString());
    for (const n of scoped.querySelectorAll(`[data-allow="${f.key}"]`)) n.remove();
    const m = new RegExp(f.pattern, f.flags ?? 'i').exec(scoped.text.replace(/\s+/g, ' ') + ' ' + head);
    if (m) fail(url, `says "${m[0]}" (rule: ${f.key})`);
  }
  // Words that bring the search and are not the correct term: only in the title, the description,
  // the h1 and the first paragraph, never in the rest of the page.
  for (const f of rules.onlyInOpening) {
    const rest = parse(body.toString());
    rest.querySelector('h1')?.remove();
    rest.querySelector('.lede')?.remove();
    for (const n of rest.querySelectorAll(`header, footer, nav, blockquote, .sources, .guide-list, [data-allow="${f.key}"]`)) n.remove();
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

// The stylesheets the build wrote: no font or image from another origin, no import.
for (const file of walk(DIST, '.css')) {
  const css = readFileSync(file, 'utf8');
  if (/@import/i.test(css)) fail(urlOf(file), '@import in a stylesheet');
  for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)/g)) if (!sameOrigin(m[1]) && !m[1].startsWith('data:image/svg+xml')) fail(urlOf(file), `stylesheet loads from another origin: ${m[1].slice(0, 60)}`);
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
  if (frontValue(front, 'approvedHash') !== reviewHash(front, body)) fail(file, 'approved, and the page (header or text) changed after the approval: approve it again');
  if (!frontValue(front, 'reviewed')) fail(file, 'approved without the review date');
}

if (failures.length > 0) {
  console.error(failures.map((f) => `✗ ${f}`).join('\n'));
  console.error(`\n${failures.length} problem(s) in ${pages.size} page(s).`);
  process.exit(1);
}
console.log(`✓ ${pages.size} page(s) checked, ${indexable.size} indexable, ${listed.size} in the sitemap.`);

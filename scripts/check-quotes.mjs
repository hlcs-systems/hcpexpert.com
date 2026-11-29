// Every sentence a guide page quotes from a standard is looked up, word by word, in the official
// text stored outside this repository (SOURCES_TEXT_DIR, one .txt per source). Runs on the
// writer's machine before a page is offered for review: the sources are not in this repository.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { splitFrontmatter, walk } from './lib.mjs';

const DIR = process.env.SOURCES_TEXT_DIR ?? join(homedir(), 'projetos', 'sites-fontes');
// Spacing, line breaks, quotation marks and hyphenation differ between a PDF and a page; words do not.
const norm = (s) =>
  s
    .replace(/[“”„"‘’'`´]/g, '')
    .replace(/[‐‑‒–—-]\s*\n\s*/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:)])/g, '$1')
    .trim()
    .toLowerCase();

const cache = new Map();
function sourceText(key) {
  if (!cache.has(key)) {
    const file = join(DIR, `${key}.txt`);
    cache.set(key, existsSync(file) ? norm(readFileSync(file, 'utf8')) : null);
  }
  return cache.get(key);
}

let failures = 0;
let checked = 0;
for (const file of walk('src/content/guide', '.md')) {
  const { front, body } = splitFrontmatter(readFileSync(file, 'utf8'));
  // `quotes:` is a YAML list of { source, text }; read with a small parser to stay free of dependencies.
  const block = /^quotes:\n((?:[ \t]+.*\n?)*)/m.exec(front + '\n')?.[1] ?? '';
  const items = [...block.matchAll(/-\s*source:\s*(.+)\n\s+text:\s*(?:>-?\n((?:\s{4,}.*\n?)+)|(.+))/g)].map((m) => ({
    source: m[1].trim().replace(/^['"]|['"]$/g, ''),
    text: (m[2] ?? m[3]).trim().replace(/^(['"])([\s\S]*)\1$/, '$2').replace(/''/g, "'"),
  }));
  if (items.length === 0) {
    console.error(`✗ ${file}: no quote to check`);
    failures++;
  }
  for (const q of items) {
    checked++;
    const text = sourceText(q.source);
    if (text === null) {
      console.error(`✗ ${file}: source "${q.source}" is not in ${DIR}`);
      failures++;
    } else if (!text.includes(norm(q.text))) {
      console.error(`✗ ${file}: not found in ${q.source}: "${q.text.slice(0, 90)}…"`);
      failures++;
    } else if (!norm(body).includes(norm(q.text))) {
      console.error(`✗ ${file}: the quote is declared and does not appear on the page: "${q.text.slice(0, 90)}…"`);
      failures++;
    }
  }
}
if (failures > 0) {
  console.error(`\n${failures} problem(s) in ${checked} quote(s).`);
  process.exit(1);
}
console.log(`✓ ${checked} quote(s) found word by word in the stored official texts.`);

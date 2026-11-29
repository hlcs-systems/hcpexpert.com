import { createHash } from 'node:crypto';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export function splitFrontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!m) throw new Error('file has no frontmatter');
  return { front: m[1], body: m[2] };
}

export const bodyHash = (body) => createHash('sha256').update(body.trim()).digest('hex');

export function walk(dir, ext) {
  const out = [];
  let names;
  try {
    names = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of names) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path, ext));
    else if (path.endsWith(ext)) out.push(path);
  }
  return out;
}

/** The value of a one-line `key: value` of the frontmatter, without quotes. */
export function frontValue(front, key) {
  const m = new RegExp(`^${key}:\\s*(.*)$`, 'm').exec(front);
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : undefined;
}

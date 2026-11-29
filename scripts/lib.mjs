import { createHash } from 'node:crypto';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export function splitFrontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!m) throw new Error('file has no frontmatter');
  return { front: m[1], body: m[2] };
}

/** The lines of the header that the approval itself writes: they are not part of what was reviewed. */
const VOLATILE = /^(status|reviewed|approvedHash):/;
export const reviewedFront = (front) => front.split('\n').filter((l) => !VOLATILE.test(l));

/**
 * The hash of everything the physician reviewed: the header (title, description, summary, sources,
 * quotes) AND the text. Hashing the text alone would let a title or a quoted rule change after the
 * approval and still be published as approved.
 */
export const reviewHash = (front, body) =>
  createHash('sha256')
    .update(reviewedFront(front).join('\n').trim() + '\n---\n' + body.trim())
    .digest('hex');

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

// Marks pages as reviewed and approved by the owner: `npm run approve -- src/content/guide/x.md …`
// Writes `status: approved`, today's date and the hash of the body. An edit after approval changes
// the hash, and `npm run check` then refuses to publish the page until it is approved again.
import { readFileSync, writeFileSync } from 'node:fs';
import { bodyHash, splitFrontmatter } from './lib.mjs';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('usage: npm run approve -- <file.md> [...]');
  process.exit(2);
}
const today = new Date().toISOString().slice(0, 10);
for (const file of files) {
  const { front, body } = splitFrontmatter(readFileSync(file, 'utf8'));
  const kept = front.split('\n').filter((l) => !/^(status|reviewed|approvedHash):/.test(l));
  kept.push(`status: approved`, `reviewed: ${today}`, `approvedHash: ${bodyHash(body)}`);
  writeFileSync(file, `---\n${kept.join('\n')}\n---\n${body}`);
  console.log(`approved ${file}`);
}

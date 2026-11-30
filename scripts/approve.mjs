// Marks pages as reviewed and approved by the owner: `npm run approve -- src/content/guide/x.md …`
// Writes `status: approved`, today's date and the hash of what was reviewed (header and text). An edit after approval changes
// the hash, and `npm run check` then refuses to publish the page until it is approved again.
import { readFileSync, writeFileSync } from 'node:fs';
import { reviewHash, reviewedFront, splitFrontmatter } from './lib.mjs';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('usage: npm run approve -- <file.md> [...]');
  process.exit(2);
}
// The date of the owner's day, not of UTC: an approval late in the evening must not carry tomorrow's date.
const today = new Date().toLocaleDateString('en-CA');
for (const file of files) {
  const { front, body } = splitFrontmatter(readFileSync(file, 'utf8'));
  const kept = reviewedFront(front);
  kept.push(`status: approved`, `reviewed: ${today}`, `approvedHash: ${reviewHash(front, body)}`);
  writeFileSync(file, `---\n${kept.join('\n')}\n---\n${body}`);
  console.log(`approved ${file}`);
}

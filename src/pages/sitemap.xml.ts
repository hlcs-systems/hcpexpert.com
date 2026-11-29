import type { APIRoute } from 'astro';
import { routes } from '../lib/pages';
import { abs } from '../lib/schema';

/**
 * Written by the site itself, at the address the search consoles already know. A draft never
 * enters, in any build: the review build is not published, and its sitemap must not say otherwise.
 */
export const GET: APIRoute = async () => {
  const urls = (await routes())
    .filter((r) => !r.draft)
    .map((r) => `  <url>\n    <loc>${abs(r.href)}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

import { getCollection, type CollectionEntry } from 'astro:content';
import { site, type NavItem } from '../site.config';

/** Drafts are visible in `astro dev` and in the review build; never in the production build. */
export const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export type GuideEntry = CollectionEntry<'guide'>;
export type PageEntry = CollectionEntry<'pages'>;

const visible = (e: { data: { status: string } }) => SHOW_DRAFTS || e.data.status === 'approved';

export async function guidePages(): Promise<GuideEntry[]> {
  const all = await getCollection('guide');
  return all.filter(visible).sort((a, b) => a.data.order - b.data.order);
}

export async function plainPages(): Promise<PageEntry[]> {
  return (await getCollection('pages')).filter(visible);
}

export const guideHref = (e: GuideEntry) => `${site.guideBase}${e.id}/`;
export const pageHref = (e: PageEntry) => `/${e.id}/`;

export interface Route {
  href: string;
  lastmod: string;
  draft: boolean;
}

const day = (d: Date | null) => (d ?? new Date()).toISOString().slice(0, 10);

/** Every page the build writes, which is what the sitemap, the menu and the review list read. */
export async function routes(): Promise<Route[]> {
  const guide = await guidePages();
  const plain = await plainPages();
  // Pages written as `.astro` files are declared by the site, with the date each one last changed.
  const list: Route[] = site.fixedRoutes.map((r) => ({ ...r, draft: false }));
  for (const p of plain) list.push({ href: pageHref(p), lastmod: day(p.data.reviewed), draft: p.data.status !== 'approved' });
  if (guide.length > 0) {
    const newest = guide.map((g) => day(g.data.reviewed)).sort().at(-1)!;
    list.push({ href: site.guideBase, lastmod: newest, draft: guide.every((g) => g.data.status !== 'approved') });
  }
  for (const g of guide) list.push({ href: guideHref(g), lastmod: day(g.data.reviewed), draft: g.data.status !== 'approved' });
  return list;
}

/** Menu items whose page exists; an item falls back to its anchor, or leaves the menu. */
export async function liveNav(items: NavItem[]): Promise<{ label: string; href: string }[]> {
  const built = new Set((await routes()).map((r) => r.href));
  const out: { label: string; href: string }[] = [];
  for (const item of items) {
    const path = item.href.split('#')[0];
    if (built.has(path)) out.push({ label: item.label, href: item.href });
    else if (item.fallback) out.push({ label: item.label, href: item.fallback });
  }
  return out;
}

/** The trial link of a page: the campaign tag says which page sent the visitor (ADR 0153). */
export const trialLink = (source: string) => `${site.trialUrl}?src=site-${source}`;

export const formatDate = (d: Date) => new Intl.DateTimeFormat(site.lang, { ...site.dateFormat, timeZone: 'UTC' }).format(d);

/**
 * The text a demo request starts with. With the name of the page, the message itself says where the visitor came
 * from: the site has no tracker, so this is how the team knows which page brought the contact.
 */
export const demoMessage = (page?: string) => (page ? site.strings.demoMessageFrom.replace('{page}', page) : site.strings.demoMessage);

/** Where "request a demo" leads: WhatsApp when the site has a number, the e-mail program otherwise. */
export function demoLink(page?: string): string {
  const text = encodeURIComponent(demoMessage(page));
  if (site.whatsapp) return `https://wa.me/${site.whatsapp}?text=${text}`;
  return `mailto:${site.contactEmail}?subject=${text}`;
}

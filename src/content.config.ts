import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { site } from './site.config';
import rules from './site.rules.json';

/** Only the "word that brings the search" rules can be lifted for a whole page; a forbidden word never can. */
const PAGE_EXEMPTIONS = new Set((rules.onlyInOpening ?? []).map((f: { key: string }) => f.key));

/** `approved` is the physician's review: only approved pages are built for production. */
const review = {
  status: z.enum(['draft', 'approved']).default('draft'),
  reviewed: z.coerce.date().nullable().default(null),
  /** sha-256 of the body when it was approved: an edit after approval is caught by the check. */
  approvedHash: z.string().optional(),
};

const head = {
  title: z.string().max(62),
  description: z.string().min(70).max(160),
  h1: z.string(),
};

const guide = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guide' }),
  schema: z.object({
    ...head,
    ...review,
    /** The short answer, shown under the title and used by search engines as the snippet. */
    summary: z.string().min(60),
    theme: z.enum(site.themes.map((t) => t.key) as [string, ...string[]]),
    order: z.number(),
    sources: z.array(z.object({ label: z.string(), cite: z.string().optional(), url: z.string().url() })).min(1),
    /** Sentences quoted on the page, each checked word by word against the stored official text. */
    quotes: z.array(z.object({ source: z.string(), text: z.string().min(12) })).min(1),
    related: z.array(z.string()).default([]),
    /** Question and answer pairs, when the subject has real questions; they become FAQ data. */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /**
     * The single opening-only rule this page is exempt from in its body, when the word IS the subject of the
     * page. Never a forbidden word: those keep their per-sentence exemption, and the check refuses the rest.
     */
    allow: z
      .array(z.string().refine((key) => PAGE_EXEMPTIONS.has(key), 'only an opening-only rule can be lifted for a page'))
      .max(1)
      .default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    ...head,
    ...review,
    lede: z.string().optional(),
    /** `prose` is one reading column; `wide` lets the page bring its own sections. */
    layout: z.enum(['prose', 'wide']).default('prose'),
    /** Name of the page in the trial link (`?src=site-<source>`). */
    source: z.string().optional(),
    crumbs: z.array(z.object({ name: z.string(), href: z.string() })).default([]),
    schemaType: z.enum(['WebPage', 'AboutPage', 'ContactPage', 'ProfilePage']).default('WebPage'),
  }),
});

export const collections = { guide, pages };

/**
 * Everything that belongs to THIS site: the brand, the language, the menu and the words of the
 * shared mould. The folders `src/layouts`, `src/components`, `src/lib`, `src/styles` and `scripts`
 * are the mould and are the same in hcpexpert.com and pcaexpert.com.br; only this file,
 * `src/pages`, `src/content` and `public` differ.
 */
import rules from './site.rules.json';

/** What the built pages are checked against lives in `site.rules.json`, read by `scripts/check.mjs`. */
export { rules };

export interface NavItem {
  label: string;
  href: string;
  /** Used while `href` is not published yet (a draft). Without it, the item is left out. */
  fallback?: string;
}

export const site = {
  url: 'https://hcpexpert.com',
  lang: 'en-US',
  ogLocale: 'en_US',
  brand: 'HCP Expert',
  legalName: 'HLCS Systems LLC',
  country: 'United States',
  contactEmail: 'contact@hcpexpert.com',
  /** WhatsApp number in international digits, or null when the site has none. */
  whatsapp: null as string | null,
  trialUrl: 'https://trial.hcpexpert.com/trial',
  /** False hides every "free trial" action (the environment does not answer yet). */
  trialLive: true,
  signInUrl: 'https://trial.hcpexpert.com',
  logo: { light: '/brand/hcp-expert-horizontal.svg', dark: '/brand/hcp-expert-horizontal-dark.svg' },
  ogImage: '/brand/og-image.png',
  ogImageAlt:
    'HCP Expert, software for OSHA hearing conservation programs, next to a sample audiogram that compares a baseline with an annual test.',
  guideBase: '/guide/',
  guideName: 'Hearing conservation guide',
  reviewer: {
    name: 'Hugo Leite, MD',
    role: 'Otolaryngologist (licensed in Brazil)',
    href: '/about/hugo-leite/',
    /** Professional registrations shown next to the name, exactly as the owner gave them. */
    ids: [] as string[],
  },
  nav: [
    { label: 'Software', href: '/hearing-conservation-software/', fallback: '/#what-it-does' },
    { label: 'Guide', href: '/guide/' },
    { label: 'Who it is for', href: '/#who-it-is-for' },
    { label: 'Security', href: '/security/', fallback: '/#security' },
    { label: 'Contact', href: '/contact/', fallback: '/#contact' },
  ] as NavItem[],
  footer: [
    { label: 'Software', href: '/hearing-conservation-software/', fallback: '/#what-it-does' },
    { label: 'Guide', href: '/guide/' },
    { label: 'Glossary', href: '/glossary/' },
    { label: 'Security', href: '/security/', fallback: '/#security' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/', fallback: '/#contact' },
    { label: 'Privacy', href: '/privacy/' },
  ] as NavItem[],
  /** Pages written as `.astro` files, with the date each one last changed (the sitemap reads it). */
  fixedRoutes: [
    { href: '/', lastmod: '2026-12-10' },
    { href: '/privacy/', lastmod: '2026-11-22' },
  ],
  /** Themes of the guide, in the order of the index page. */
  themes: [
    { key: 'program', label: 'The program' },
    { key: 'testing', label: 'Audiometric testing' },
    { key: 'sts', label: 'Standard threshold shift' },
    { key: 'recordkeeping', label: 'OSHA 300 and records' },
    { key: 'protection', label: 'Hearing protection' },
    { key: 'context', label: 'Other rules and comparisons' },
  ],
  strings: {
    skip: 'Skip to content',
    home: 'Home',
    homeAria: 'HCP Expert home',
    mainNav: 'Main',
    footerNav: 'Footer',
    breadcrumb: 'You are here',
    trial: 'Start a free trial',
    demo: 'Request a demo',
    signIn: 'Sign in',
    tableLabel: 'Table',
    sources: 'Sources',
    sourcesNote: 'Every rule on this page is quoted from the official text. Read the source before you rely on it.',
    reviewedBy: 'Reviewed by',
    reviewedOn: 'Last reviewed on',
    notAdvice:
      'This page explains a regulation. It is not legal or medical advice, and it does not replace the judgment of the professional who supervises the program.',
    related: 'Related pages',
    draft: 'DRAFT. Not reviewed and not published.',
    ctaTitle: 'See it with a complete sample program',
    ctaText:
      'HCP Expert keeps the audiometric testing program in one record, with the rule next to every result. The free trial runs for 14 days on fictional data.',
    ctaContactTitle: 'See it with your own program',
    ctaContactText:
      'Tell us how many employers, workers and testing sites you have. We will write back to arrange a demonstration with sample data.',
    emailCta: 'Email contact@hcpexpert.com',
    whatsappCta: '',
    demoMessage: 'HCP Expert demo request',
    /** The same request, with the page the visitor was reading; `{page}` is its title. */
    demoMessageFrom: 'HCP Expert demo request (from the page "{page}")',
    faqTitle: 'Common questions',
    reviewTitle: 'Revisão das páginas',
    copyright: 'HCP Expert is a product of HLCS Systems LLC.',
    guideIntro:
      'One page for each question a hearing conservation program raises, with the rule quoted from 29 CFR 1910.95 and 29 CFR 1904.10 and a link to the official text.',
    notFoundTitle: 'Page not found',
    notFoundText: 'Error 404. The address you followed does not exist on this site.',
    notFoundAction: 'Go to the home page',
  },
  dateFormat: { year: 'numeric', month: 'long', day: 'numeric' } as Intl.DateTimeFormatOptions,
};

export type Site = typeof site;

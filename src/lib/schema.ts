import { site } from '../site.config';

/** schema.org nodes. This is data for search engines, never executable script. */
export const abs = (path: string) => new URL(path, site.url).toString();

export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.legalName,
    url: `${site.url}/`,
    logo: abs('/apple-touch-icon.png'),
    email: site.contactEmail,
    brand: { '@type': 'Brand', name: site.brand },
    areaServed: { '@type': 'Country', name: site.country },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${site.url}/`,
    name: site.brand,
    inLanguage: site.lang,
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbNode(items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.href) })),
  };
}

export function reviewerNode() {
  return {
    '@type': 'Person',
    '@id': `${abs(site.reviewer.href)}#person`,
    name: site.reviewer.name,
    jobTitle: site.reviewer.role,
    url: abs(site.reviewer.href),
  };
}

export function articleNodes(o: { href: string; title: string; description: string; reviewed: Date | null }) {
  const url = abs(o.href);
  const date = o.reviewed?.toISOString().slice(0, 10);
  return [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: o.title,
      description: o.description,
      inLanguage: site.lang,
      isPartOf: { '@id': WEBSITE_ID },
      ...(date ? { lastReviewed: date, reviewedBy: reviewerNode() } : {}),
    },
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: o.title,
      description: o.description,
      inLanguage: site.lang,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      ...(date ? { datePublished: date, dateModified: date } : {}),
    },
  ];
}

export function faqNode(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function webPageNode(o: { href: string; title: string; description: string; type?: string }) {
  const url = abs(o.href);
  return {
    '@type': o.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: o.title,
    description: o.description,
    inLanguage: site.lang,
    isPartOf: { '@id': WEBSITE_ID },
  };
}

export const graph = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

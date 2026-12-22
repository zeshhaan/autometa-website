import { site, buildAreas, capabilities, industries, faqs } from './site';

/** Absolute site URL. Keep in sync with `site` in astro.config.mjs. */
export const siteUrl = 'https://autometa.ae';

/**
 * Pages listed in sitemap.xml. The /solutions/* pages are left out on purpose:
 * they stay reachable by URL but are not promoted anywhere (see README).
 */
export const sitemapPaths = ['/'];

const orgId = `${siteUrl}/#organization`;

/** Site-wide JSON-LD: who Autometa is and what the website is. Emitted on every page. */
export const siteGraph = [
  {
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    url: `${siteUrl}/`,
    logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png`, width: 512, height: 512 },
    image: `${siteUrl}/og.png`,
    description: site.description,
    slogan: site.tagline,
    email: site.email,
    telephone: site.whatsapp,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.email,
      telephone: site.whatsapp,
    },
    knowsAbout: [
      ...buildAreas.map((a) => a.eyebrow),
      ...capabilities.map((c) => c.name),
    ],
  },
  {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: site.name,
    url: `${siteUrl}/`,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': orgId },
  },
];

/** Homepage-only JSON-LD: the services we offer and the FAQ shown on the page. */
export const homeGraph = [
  {
    '@type': 'OfferCatalog',
    '@id': `${siteUrl}/#services`,
    name: 'What we build',
    provider: { '@id': orgId },
    itemListElement: buildAreas.map((a) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: a.eyebrow,
        description: a.description,
        provider: { '@id': orgId },
      },
    })),
  },
  {
    '@type': 'FAQPage',
    '@id': `${siteUrl}/#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
];

/** Plain-text summary for AI assistants, served at /llms.txt (llmstxt.org format). */
export function llmsTxt(): string {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Website: ${siteUrl}/`,
    `Email: ${site.email}`,
    `WhatsApp: ${site.whatsapp}`,
    '',
    '## What we build',
    '',
    ...buildAreas.map((a) => `- **${a.eyebrow}**: ${a.description}`),
    '',
    '## Capabilities',
    '',
    ...capabilities.map((c) => `- **${c.name}**: ${c.description}`),
    '',
    '## Industries',
    '',
    ...industries.map((i) => `- **${i.name}**: ${i.description}`),
    '',
    '## FAQ',
    '',
    ...faqs.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
    '## Pages',
    '',
    `- [Home](${siteUrl}/): everything above, plus how we work and how to start a project`,
    '',
  ];
  return lines.join('\n');
}

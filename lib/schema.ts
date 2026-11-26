import { SITE } from './site';

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Organization entity.
 *
 * Deliberately excludes aggregateRating, numberOfEmployees, foundingDate,
 * legalName, slogan and other unverified identifiers. Only publish these
 * after business-owner confirmation and when visible on the site.
 */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: SITE.url,
    logo: {
      '@type': 'ImageObject',
      url: SITE.logo,
      width: SITE.logoWidth,
      height: SITE.logoHeight,
    },
    image: SITE.logo,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.telephone,
    sameAs: SITE.sameAs,
    address: SITE.address,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Worldwide',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE.email,
        telephone: SITE.telephone,
        areaServed: 'Global',
        availableLanguage: SITE.availableLanguages,
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: SITE.supportEmail,
        areaServed: 'Global',
        availableLanguage: ['en'],
      },
    ],
    knowsAbout: SITE.knowsAbout,
  };
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: SITE.url,
    description: SITE.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE.url}/#software`,
    name: 'SpaceSign AI Platform',
    alternateName: SITE.alternateName,
    applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
    applicationSubCategory: 'Contract Management Software',
    operatingSystem: 'Web-based',
    url: SITE.url,
    image: SITE.logo,
    description:
      'AI-powered contract intelligence and electronic signature platform combining document chat, risk detection, clause extraction, and secure digital signing.',
    publisher: { '@id': `${SITE.url}/#organization` },
    author: { '@id': `${SITE.url}/#organization` },
    isPartOf: { '@id': `${SITE.url}/#website` },
    featureList: [
      'AI Contract Analysis',
      'Electronic Signature',
      'Document Chat AI',
      'Risk Assessment & Detection',
      'Clause Extraction & Insights',
      'Contract Lifecycle Management',
      'Document Intelligence',
      'Audit Trails',
    ],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${SITE.url}/pricing`,
      description:
        'Free tier available. Paid plans are published on the SpaceSign pricing page.',
    },
  };
}

export function serviceSchemas() {
  return SITE.services.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': service.id,
    serviceType: service.serviceType,
    name: service.name,
    description: service.description,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Worldwide',
    },
    url: service.url,
  }));
}

export function editorialTeamSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/#editorial-team`,
    name: 'Space Sign Editorial Team',
    alternateName: 'Space AI Editorial Team',
    jobTitle: 'Editorial Team',
    description:
      'The Space Sign Editorial Team produces content on e-signature technology, AI-powered contract analysis, security, and enterprise document workflows.',
    url: `${SITE.url}/aboutus`,
    sameAs: ['https://www.linkedin.com/company/space-sign-ai/'],
    worksFor: { '@id': `${SITE.url}/#organization` },
    knowsAbout: SITE.knowsAbout,
  };
}

export function faqPageSchema(faqs: FaqItem[], pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[],
  id: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

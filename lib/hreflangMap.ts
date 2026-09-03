export interface HreflangSet {
  en: string;
  de: string;
  ja: string;
  zh: string;
}

const notaryGroup: HreflangSet = {
  en: '/online-notary-services',
  de: '/de/online-notar-dienste',
  ja: '/ja-jp/products/e-notarization',
  zh: '/chinese/products/e-notarization'
};

const signatureGroup: HreflangSet = {
  en: '/electronic-signature-software',
  de: '/de/elektronische-signatur-software',
  ja: '/ja-jp/products/e-signature',
  zh: '/chinese/products/e-signature'
};

const homepageGroup: HreflangSet = {
  en: '/',
  de: '/de',
  ja: '/ja-jp',
  zh: '/chinese'
};

// Create a lookup map for instant lookup of any of the paths in the group
const lookupMap: Record<string, HreflangSet> = {};

function registerGroup(group: HreflangSet) {
  lookupMap[group.en] = group;
  lookupMap[group.de] = group;
  lookupMap[group.ja] = group;
  lookupMap[group.zh] = group;
}

// German duplicate of elektronische-signatur-software — maps to same hreflang group
const deDigitalSignatureGroup: HreflangSet = {
  en: '/electronic-signature-software',
  de: '/de/digitale-signatur-software',
  ja: '/ja-jp/products/e-signature',
  zh: '/chinese/products/e-signature'
};

// EN-only pages (no DE/JA/ZH equivalent) — should only declare x-default
const enOnlyPaths = new Set([
  '/ai-systems-reference',
  '/ai-trust',
  '/audit-trail-explained',
  '/compliance',
  '/contract-starter-kit',
  '/contract-template-library',
  '/digital-signature-online',
  '/digital-signature-software',
  '/security',
  '/signature-readiness-checklist',
  '/social-media-platforms',
  '/videos',
  '/vs/adobe-sign',
  '/vs/pandadoc',
  '/case-studies',
]);

registerGroup(notaryGroup);
registerGroup(signatureGroup);
registerGroup(homepageGroup);
registerGroup(deDigitalSignatureGroup);

export function getHreflangSet(canonicalPath: string): HreflangSet {
  // Normalize path (ensure leading slash, no trailing slash unless it is just '/')
  let normalized = canonicalPath.trim();
  if (!normalized.startsWith('/')) {
    normalized = '/' + normalized;
  }
  if (normalized.endsWith('/') && normalized.length > 1) {
    normalized = normalized.slice(0, -1);
  }

  // Check lookup map first
  if (lookupMap[normalized]) {
    return lookupMap[normalized];
  }

  // Derive EN path from the canonical path (strip locale prefix)
  let enPath = normalized;
  if (normalized.startsWith('/de/')) {
    enPath = normalized.substring(3);
  } else if (normalized === '/de') {
    enPath = '/';
  } else if (normalized.startsWith('/ja-jp/')) {
    enPath = normalized.substring(6);
  } else if (normalized === '/ja-jp') {
    enPath = '/';
  } else if (normalized.startsWith('/chinese/')) {
    enPath = normalized.substring(8);
  } else if (normalized === '/chinese') {
    enPath = '/';
  }

  // Normalize enPath
  if (!enPath.startsWith('/')) {
    enPath = '/' + enPath;
  }
  if (enPath.endsWith('/') && enPath.length > 1) {
    enPath = enPath.slice(0, -1);
  }

  // For EN-only pages, return only EN variant (no DE/JA/ZH)
  if (enOnlyPaths.has(enPath)) {
    return {
      en: enPath,
      de: enPath,
      ja: enPath,
      zh: enPath,
    };
  }

  // Handle /de/vs → /compare mapping
  if (enPath === '/vs') {
    return {
      en: '/compare',
      de: '/de/vs',
      ja: '/ja-jp/vs',
      zh: '/chinese/vs',
    };
  }

  // Fallback: derive paths by adding locale prefixes
  return {
    en: enPath,
    de: enPath === '/' ? '/de' : `/de${enPath}`,
    ja: enPath === '/' ? '/ja-jp' : `/ja-jp${enPath}`,
    zh: enPath === '/' ? '/chinese' : `/chinese${enPath}`
  };
}

// Slugs that are translated across various locales:
const deBlogSlugs = new Set([
  'why-open-source-e-signatures-matter',
  'ai-document-analysis-future'
]);

const jaBlogSlugs = new Set([
  'why-open-source-e-signatures-matter',
  'ai-document-analysis-future',
  'self-hosting-guide-docker',
  'eidas-esign-compliance-2026',
  'docusign-alternative-comparison',
  'legal-validity-esignatures-construction',
  'automating-change-orders-construction',
  'api-integration-best-practices'
]);

const zhBlogSlugs = new Set([
  'why-open-source-e-signatures-matter',
  'ai-document-analysis-future',
  'self-hosting-guide-docker',
  'eidas-esign-compliance-2026',
  'docusign-alternative-comparison',
  'legal-validity-esignatures-construction',
  'automating-change-orders-construction',
  'api-integration-best-practices'
]);

// Returns the alternates.languages object structure for a dynamic blog page:
export function getBlogLanguages(slug: string): Record<string, string> {
  const languages: Record<string, string> = {
    'en': `https://space-sign.ai/blog/${slug}`,
    'x-default': `https://space-sign.ai/blog/${slug}`
  };

  if (deBlogSlugs.has(slug)) {
    languages['de'] = `https://space-sign.ai/de/blog/${slug}`;
  }
  if (jaBlogSlugs.has(slug)) {
    languages['ja'] = `https://space-sign.ai/ja-jp/blog/${slug}`;
  }
  if (zhBlogSlugs.has(slug)) {
    languages['zh'] = `https://space-sign.ai/chinese/blog/${slug}`;
  }

  return languages;
}

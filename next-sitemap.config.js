const fs = require('fs');
const pathModule = require('path');

let lastmodMap = {};
try {
  lastmodMap = require('./lib/sitemap-lastmod.json');
} catch {
  // Optional map; missing file should not break the postbuild sitemap step.
  lastmodMap = {};
}

// AI and answer-engine crawlers that are explicitly allowed to read public
// content. Private routes (/admin/, /api/) stay disallowed via the * policy.
// Allow-listing is informational: robots.txt is not access control.
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'CCBot',
  'cohere-ai',
  'meta-externalagent',
  'FacebookBot',
  'Bytespider',
  'YouBot',
  'Diffbot',
  'AI2Bot',
];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://space-sign.ai',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  autoLastmod: false,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: [
    // Permanent redirect sources in next.config.ts (must not be indexed)
    '/digital-signature-software',
    '/digital-signature-software/*',
    '/products/e-signature',
    '/products/e-signature/*',
    '/products/esignature',
    '/products/esignature/*',
    '/products/digital-signature',
    '/products/digital-signature/*',
    '/products/e-notarization',
    '/products/e-notarization/*',
    '/products/notarization',
    '/products/notarization/*',
    '/products/digital-notary',
    '/products/digital-notary/*',
    '/products/ron',
    '/products/ron/*',
    '/de/digitale-signatur-software',
    '/de/products/e-signature',
    '/de/products/e-notarization',
    '/vs',
    // Private and non-indexable routes.
    // /login and /login/verify rely on page-level noindex (see app/login/layout.tsx)
    // and are intentionally not disallowed in robots.txt so crawlers can read it.
    '/login',
    '/login/*',
    '/contract-starter-kit/thank-you',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        // Do not disallow auth screens here: robots rules are not access control,
        // and blocked URLs cannot surface their noindex directive.
        disallow: ['/admin/', '/api/'],
      },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/admin/', '/api/'],
      })),
    ],
  },
  transform: async (config, path) => {
    const priorityMap = {
      '/': 1.0,
      '/electronic-signature-software': 0.95,
      '/best-electronic-signature-software': 0.95,
      '/best-contract-management-software': 0.95,
      '/affordable-esignature-software': 0.9,
      '/online-notary-services': 0.9,
      '/vs/docusign': 0.9,
      '/compare/security-compliance-audit-trails': 0.9,
      '/faq': 0.85,
      '/blog': 0.85,
      '/industries/construction': 0.85,
      '/industries/supply-chains': 0.8,
      '/industries/warehouse-operations': 0.8,
      '/industries/ports': 0.8,
      '/industries/business-processes': 0.8,
      '/industries/mining': 0.7,
      '/aboutus': 0.8,
      '/careers': 0.8,
      '/industries': 0.8,
      '/pricing': 0.8,
      '/purchase': 0.8,
      '/request-a-demo': 0.8,
      '/enterprise': 0.8,
      '/features/libraries': 0.8,
      '/features/artificial-intelligence': 0.8,
      '/features/integration-capabilities': 0.8,
      '/features/microsoft-365-integration': 0.8,
      '/features/agreement-visualization': 0.8,
      '/features/digital-twin': 0.8,
      '/features/timeline': 0.8,
      '/ai-trust': 0.8,
      '/ai-systems-reference': 0.7,
      '/security': 0.7,
      '/compliance': 0.7,
      '/audit-trail-explained': 0.6,
      '/contract-template-library': 0.6,
      '/contract-starter-kit': 0.6,
      '/signature-readiness-checklist': 0.6,
      '/tools': 0.7,
      '/tools/esign-roi-calculator': 0.7,
      '/getting-started': 0.8,
      '/help': 0.8,
      '/help/docs': 0.75,
      '/help/tutorials': 0.7,
      '/help/guides': 0.7,
      '/help/api': 0.65,
      '/resources/articles': 0.7,
      '/resources/books': 0.7,
      '/resources/white-papers': 0.7,
      '/resources/academia': 0.7,
      '/resources/support': 0.7,
      '/resources/training-events': 0.7,
      '/resources/conference': 0.7,
    };

    // Read blog lastModified dates to set accurate lastmod for blog posts
    let lastmod;
    if (path.startsWith('/blog/') || path.startsWith('/de/blog/') || path.startsWith('/ja-jp/blog/') || path.startsWith('/chinese/blog/')) {
      try {
        const blogDataPath = pathModule.join(process.cwd(), 'app/blog/blogData.ts');
        const content = fs.readFileSync(blogDataPath, 'utf-8');
        const slugMatch = path.match(/\/(?:de\/|ja-jp\/|chinese\/)?blog\/(.+)$/);
        if (slugMatch) {
          const slug = slugMatch[1];
          const slugRegex = new RegExp(`"${slug}":[\\s\\S]*?\\n\\s{4}date:\\s*["']([^"']+)["']`);
          const dateMatch = content.match(slugRegex);
          if (dateMatch) {
            const parsed = new Date(`${dateMatch[1]} UTC`);
            if (!Number.isNaN(parsed.getTime())) {
              lastmod = parsed.toISOString();
            }
          }
        }
      } catch {}
    }

    if (priorityMap[path]) {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: priorityMap[path],
        lastmod: lastmod || lastmodMap[path],
      };
    }

    let priority = 0.7;

    if (path.startsWith('/products/')) {
      priority = 0.8;
    } else if (path.startsWith('/blog/')) {
      priority = 0.7;
    } else if (path.startsWith('/industries/')) {
      priority = 0.7;
    } else if (path.startsWith('/termspolicy/')) {
      priority = 0.3;
    }

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priority,
      lastmod: lastmod || lastmodMap[path],
    };
  },
};

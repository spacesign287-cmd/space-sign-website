const fs = require('fs');
const pathModule = require('path');
const lastmodMap = require('./lib/sitemap-lastmod.json');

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
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
    ],
  },
  transform: async (config, path) => {
    const priorityMap = {
      '/': 1.0,
      '/electronic-signature-software': 0.95,
      '/online-notary-services': 0.9,
      '/vs/docusign': 0.9,
      '/blog': 0.85,
      '/industries/construction': 0.85,
      '/aboutus': 0.8,
      '/careers': 0.8,
      '/industries': 0.8,
      '/pricing': 0.8,
      '/request-a-demo': 0.8,
      '/enterprise': 0.8,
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

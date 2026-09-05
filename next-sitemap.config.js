const fs = require('fs');
const pathModule = require('path');

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://space-sign.ai',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: [
    // Non-canonical URLs — redirected via next.config.ts 301s
    '/digital-signature-software',
    '/digital-signature-software/*',
    '/products/e-signature',
    '/products/e-signature/*',
    '/products/e-notarization',
    '/products/e-notarization/*',
    '/products/digital-signature',
    '/products/digital-signature/*',
    '/products/digital-notary',
    '/products/digital-notary/*',
    '/products/ron',
    '/products/ron/*',
    // Also exclude for all locales
    '/de/digital-signature-software',
    '/de/digital-signature-software/*',
    '/de/products/e-signature',
    '/de/products/e-signature/*',
    '/de/products/e-notarization',
    '/de/products/e-notarization/*',
    '/ja-jp/digital-signature-software',
    '/ja-jp/digital-signature-software/*',
    '/ja-jp/products/e-signature',
    '/ja-jp/products/e-signature/*',
    '/ja-jp/products/e-notarization',
    '/ja-jp/products/e-notarization/*',
    '/chinese/digital-signature-software',
    '/chinese/digital-signature-software/*',
    '/chinese/products/e-signature',
    '/chinese/products/e-signature/*',
    '/chinese/products/e-notarization',
    '/chinese/products/e-notarization/*',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/login/'],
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
          const slugRegex = new RegExp(`"${slug}":[\\s\\S]*?lastModified:\\s*["']([^"']+)["']`);
          const dateMatch = content.match(slugRegex);
          if (dateMatch) {
            lastmod = new Date(dateMatch[1]).toISOString();
          }
        }
      } catch {}
    }

    if (priorityMap[path]) {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: priorityMap[path],
        lastmod: lastmod || (config.autoLastmod ? new Date().toISOString() : undefined),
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
      lastmod: lastmod || (config.autoLastmod ? new Date().toISOString() : undefined),
    };
  },
};

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://space-sign.ai',
  generateRobotsTxt: true, // Generates robots.txt with sitemap reference
  sitemapSize: 5000, // Max URLs per sitemap file
  changefreq: 'weekly', // Default change frequency
  priority: 0.7, // Default priority
  exclude: [], // No exclusions needed
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
  transform: async (config, path) => {
    // Priority map for specific routes
    const priorityMap = {
      '/': 1.0,
      '/digital-signature-software': 0.95,
      '/electronic-signature-software': 0.95,
      '/esign-pdf': 0.9,
      '/products/e-signature': 0.9,
      '/products/e-notarization': 0.9,
      '/online-notary-services': 0.9,
      '/vs/docusign': 0.9,
      '/blog': 0.85,
      '/blog/how-to-esign-pdf-ultimate-guide-2026': 0.9,
      '/blog/esign-pdf-free-best-tools-2026': 0.85,
      '/blog/is-esign-pdf-legally-binding': 0.85,
      '/blog/esign-pdf-iphone-ipad-guide': 0.8,
      '/blog/esign-pdf-android-guide': 0.8,
      '/blog/legal-validity-esignatures-construction': 0.85,
      '/blog/automating-change-orders-construction': 0.85,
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
    };

    // Check for exact match first
    if (priorityMap[path]) {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: priorityMap[path],
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      };
    }

    // Pattern matching for dynamic routes
    let priority = 0.7; // Default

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
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};

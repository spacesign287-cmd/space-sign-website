/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://space-sign.ai',
  generateRobotsTxt: true, // Generates robots.txt with sitemap reference
  sitemapSize: 5000, // Max URLs per sitemap file
  changefreq: 'weekly', // Default change frequency
  priority: {
    '/': 1.0,
    '/digital-signature-software': 0.95, // High-priority SEO landing page
    '/esign-pdf': 0.9, // New eSign PDF tool page
    '/products/e-signature': 0.9,
    '/products/e-notarization': 0.9,
    '/vs/docusign': 0.9, // High-intent comparison page
    '/blog': 0.85,
    '/blog/how-to-esign-pdf-ultimate-guide-2026': 0.9, // Pillar content
    '/blog/esign-pdf-free-best-tools-2026': 0.85, // Commercial intent
    '/blog/is-esign-pdf-legally-binding': 0.85, // Trust building
    '/blog/esign-pdf-iphone-ipad-guide': 0.8, // Mobile specific
    '/blog/esign-pdf-android-guide': 0.8, // Mobile specific
    '/blog/legal-validity-esignatures-construction': 0.85, // SEO priority article
    '/blog/automating-change-orders-construction': 0.85, // SEO priority article
    '/industries/construction': 0.85,
    '/aboutus': 0.8,
    '/careers': 0.8,
    '/industries': 0.8,
    '/pricing': 0.8,
    '/request-a-demo': 0.8,
    '/products/**': 0.8,
    '/blog/**': 0.7,
    '/industries/**': 0.7,
    '/termspolicy/**': 0.3,
  },
  exclude: [], // No exclusions needed
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
};
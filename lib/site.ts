/**
 * Single source of truth for SpaceSign brand/entity facts used in metadata,
 * structured data, llms.txt and internal linking.
 *
 * Only include facts that are already published on the public website.
 * Do not add ratings, review counts, employee counts, founding dates, legal
 * identifiers or certifications here unless the business owner has confirmed
 * them and they are visible on the page that references them.
 */
export const SITE = {
  url: 'https://space-sign.ai',
  name: 'SpaceSign',
  alternateName: 'Space Sign',
  description:
    'AI-powered contract analysis and electronic signature platform. Analyze documents with AI, detect risks, extract clauses, and sign securely.',
  logo: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
  logoWidth: 512,
  logoHeight: 512,
  email: 'info@spaceaiapp.com',
  supportEmail: 'support@spaceaiapp.com',
  telephone: '+65 8611 1900',
  address: {
    '@type': 'PostalAddress' as const,
    streetAddress: '2500 Marconi Ave, Ste 101',
    addressLocality: 'Sacramento',
    addressRegion: 'CA',
    postalCode: '95821',
    addressCountry: 'US',
  },
  // Social profiles as linked from the site footer and locale footers.
  sameAs: [
    'https://www.linkedin.com/company/space-sign-ai/',
    'https://x.com/SpaceSign77',
    'https://www.instagram.com/spacesign77/',
    'https://www.youtube.com/@spacesign-u4h',
    'https://github.com/pmspaceai7-wq/space-sign',
  ],
  availableLanguages: ['en', 'zh', 'ja'],
  knowsAbout: [
    'AI Contract Analysis',
    'Electronic Signature',
    'Digital Signature',
    'Contract Lifecycle Management',
    'Document Intelligence',
    'Online Notarization',
    'eIDAS',
    'ESIGN Act',
    'UETA',
  ],
  services: [
    {
      id: 'https://space-sign.ai/electronic-signature-software#service',
      name: 'SpaceSign E-Signature',
      serviceType: 'Electronic Signature',
      description:
        'AI-powered electronic signature platform enabling secure, legally binding document signing with automated field detection, role-based workflows, and tamper-evident audit trails.',
      url: 'https://space-sign.ai/electronic-signature-software',
    },
    {
      id: 'https://space-sign.ai/ai-contract-analysis#service',
      name: 'SpaceSign AI Contract Analysis',
      serviceType: 'AI Contract Analysis',
      description:
        'AI-powered contract review that extracts clauses, highlights potential risks, identifies key obligations, and provides conversational document chat with cited answers.',
      url: 'https://space-sign.ai/ai-contract-analysis',
    },
    {
      id: 'https://space-sign.ai/products/ai-document-intelligence#service',
      name: 'SpaceSign Document Intelligence',
      serviceType: 'Document Intelligence',
      description:
        'Automated document analysis that reads and extracts insights from contracts, NDAs, leases, and other business documents, with batch processing support.',
      url: 'https://space-sign.ai/products/ai-document-intelligence',
    },
    {
      id: 'https://space-sign.ai/products/iam#service',
      name: 'SpaceSign Intelligent Agreement Management',
      serviceType: 'Contract Lifecycle Management',
      description:
        'End-to-end contract lifecycle management with AI clause extraction, renewal tracking, obligation monitoring, and team collaboration workflows.',
      url: 'https://space-sign.ai/products/iam',
    },
    {
      id: 'https://space-sign.ai/online-notary-services#service',
      name: 'SpaceSign Online Notary Services',
      serviceType: 'Online Notarization',
      description:
        'Remote Online Notarization (RON) via secure video call with AI-powered pre-notarization document analysis, identity verification, and tamper-evident digital seals.',
      url: 'https://space-sign.ai/online-notary-services',
    },
    {
      id: 'https://space-sign.ai/solutions/self-hosted-esignature#service',
      name: 'SpaceSign Self-hosted E-signature',
      serviceType: 'Self-hosted E-signature',
      description:
        'Deploy the SpaceSign electronic signature and contract intelligence platform on your own infrastructure for greater data control, compliance, and customization.',
      url: 'https://space-sign.ai/solutions/self-hosted-esignature',
    },
  ],
} as const;

export type SiteConfig = typeof SITE;

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Providers } from './providers'
import Script from 'next/script';
// import Footer from '@/components/Footer' // We'll add this once you share footer code
import { CopilotKit } from '@copilotkit/react-core'
import SpaceSignCopilot from '@/components/SpaceSignCopilot'
import WhatsAppButton from '@/components/WhatsappButton'
import GlobalBreadcrumbSchema from '@/components/GlobalBreadcrumbSchema'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://space-sign.ai'),
  title: {
    default: 'SpaceSign - AI Contract Analysis & Electronic Signature Platform',
    template: '%s | SpaceSign'
  },
  description: 'AI-powered contract intelligence and digital signature platform. Analyze documents with AI, detect risks, extract clauses, and sign securely. Free trial for SMBs & enterprises.',
  keywords: [
    // Primary AI + e-signature keywords
    'AI contract analysis software',
    'electronic signature platform',
    'digital signature software',
    'contract management system',
    'document automation tool',
    'AI document intelligence',
    'contract risk detection',
    'clause extraction software',
    // Brand terms
    'SpaceSign',
    'Space Sign',
    'Space Sign AI',
    // Secondary keywords
    'secure online signatures',
    'digital contract signing',
    'AI contract review',
    'document chat AI',
    'automated document workflow',
    'contract intelligence platform',
  ],
  authors: [{ name: 'Space AI' }],
  creator: 'Space Sign',
  publisher: 'Space Sign',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://space-sign.ai',
    title: 'Space Sign - Digital E-Signature Platform',
    description: 'Fast, secure, and legally binding electronic signatures for your business. Streamline your document workflow with Space Sign.',
    siteName: 'Space Sign',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Space Sign - Digital E-Signature Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Space Sign - Digital E-Signature Platform',
    description: 'Fast, secure, and legally binding electronic signatures for your business.',
    images: ['/twitter-image.jpg'],
    creator: '@spacesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'Bj_a0I5I5NXBoN-8hcQo9-3CMWPg3KjoDTzSjsuGhUM',
    other: {
      'ahrefs-site-verification': '51fb8d240ff746e66dbf8d4acbbe0b8508e913ae5227fa71048e08c9141cf939',
    },
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#6366f1" />

        {/* Organization schema — rendered server-side so AI crawlers can verify the entity */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://space-sign.ai/#organization',
              name: 'SpaceSign',
              alternateName: 'Space Sign AI',
              legalName: 'Space Sign Inc.',
              url: 'https://space-sign.ai',
              logo: {
                '@type': 'ImageObject',
                url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
                width: 512,
                height: 512,
              },
              image: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
              description:
                'AI-powered contract analysis and electronic signature platform that delivers document chat, risk detection, clause insights, and unlimited signing for SMBs and enterprises.',
              email: 'info@spaceaiapp.com',
              telephone: '+65 8611 1900',
              foundingDate: '2024',
              numberOfEmployees: {
                '@type': 'QuantitativeValue',
                value: 50,
              },
              slogan: '7+ years of combined experience; 500+ organizations served; 10,000+ documents processed',
              sameAs: [
                'https://www.linkedin.com/company/space-sign-ai/',
                'https://x.com/SpaceSign77',
                'https://www.instagram.com/spacesign77/',
                'https://www.youtube.com/@spacesign-u4h',
                'https://github.com/pmspaceai7-wq/space-sign',
              ],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  contactType: 'sales',
                  email: 'info@spaceaiapp.com',
                  telephone: '+65 8611 1900',
                  areaServed: 'Global',
                  availableLanguage: ['en', 'zh', 'ja'],
                },
                {
                  '@type': 'ContactPoint',
                  contactType: 'customer service',
                  email: 'support@spaceaiapp.com',
                  areaServed: 'Global',
                  availableLanguage: ['en'],
                },
              ],
              address: {
                '@type': 'PostalAddress',
                streetAddress: '2500 Marconi Ave, Ste 101',
                addressLocality: 'Sacramento',
                addressRegion: 'CA',
                postalCode: '95821',
                addressCountry: 'US',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                bestRating: '5',
                worstRating: '1',
                ratingCount: '185',
                reviewCount: '156',
              },
              knowsAbout: [
                'AI Contract Analysis',
                'Electronic Signature',
                'Digital Signature',
                'Contract Lifecycle Management',
                'Document Intelligence',
                'Online Notarization',
                'eIDAS Compliance',
                'ESIGN Act Compliance',
              ],
            }),
          }}
        />

        {/* Person schema — server-rendered author/team entity for E-E-A-T and AI credibility */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              '@id': 'https://space-sign.ai/#editorial-team',
              name: 'Space Sign Editorial Team',
              alternateName: 'Space AI Editorial Team',
              jobTitle: 'Editorial & Research Team',
              description:
                'The Space Sign Editorial Team produces research-driven content on e-signature technology, AI-powered contract analysis, security, and enterprise document workflows. Content is reviewed by subject matter experts across legal, security, and product domains.',
              url: 'https://space-sign.ai/aboutus',
              sameAs: ['https://www.linkedin.com/company/space-sign-ai/'],
              worksFor: {
                '@id': 'https://space-sign.ai/#organization',
              },
              knowsAbout: [
                'E-Signature Technology',
                'AI Contract Analysis',
                'Document Workflows',
                'Enterprise Software',
                'Digital Signature Compliance',
              ],
            }),
          }}
        />

        {/* Preload critical resources for improved LCP */}
        <link
          rel="preload"
          href="/images/icononly_transparent_nobuffer.png"
          as="image"
          type="image/png"
        />

        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        <script
          dangerouslySetInnerHTML={{
            __html: `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-KCMVX75W');
    `,
          }}
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-G0SW8G4PWT"
        ></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-G0SW8G4PWT');
      `,
          }}
        />
      </head>
      <body className="antialiased">
        <Script id="spacesign-ld" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': ['Organization', 'SoftwareApplication'],
            '@id': 'https://space-sign.ai/#organization',
            name: 'SpaceSign',
            alternateName: 'Space Sign AI',
            url: 'https://space-sign.ai',
            legalName: 'Space Sign Inc.',
            logo: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
            description:
              'AI-powered contract analysis and electronic signature platform that delivers document chat, risk detection, clause insights, and unlimited signing for SMBs and enterprises.',
            sameAs: [
              'https://x.com/SpaceSign77',
              'https://www.instagram.com/spacesign77/',
              'https://www.youtube.com/@spacesign-u4h',
              'https://www.linkedin.com/company/space-sign-ai/',
              'https://github.com/pmspaceai7-wq/space-sign',
            ],
            applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
            operatingSystem: 'Web-based',
            releaseDate: '2024-01-01',
            author: {
              '@id': 'https://space-sign.ai/#organization',
            },
            publisher: {
              '@id': 'https://space-sign.ai/#organization',
            },
            featureList: [
              'AI Contract Analysis',
              'Electronic Signature',
              'Document Chat AI',
              'Risk Assessment & Detection',
              'Clause Extraction & Insights',
              'Search Result Highlighting',
              'Contract Intelligence',
              'Digital Document Workflow',
              'Secure Online Signing',
              'Automated Document Processing',
            ],
            keywords: 'AI contract analysis, electronic signature platform, digital signature software, contract management, document automation, AI document intelligence',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              priceValidUntil: '2025-12-31',
              availability: 'https://schema.org/InStock',
              url: 'https://space-sign.ai/pricing',
              description: 'Free trial available with premium plans starting at affordable rates',
            },
            contactPoint: [
              {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'info@spaceaiapp.com',
                telephone: '+65 8611 1900',
                areaServed: 'Global',
                availableLanguage: ['en', 'zh', 'ja'],
              },
              {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                email: 'support@spaceaiapp.com',
                areaServed: 'Global',
                availableLanguage: ['en'],
              },
            ],
            brand: {
              '@type': 'Brand',
              name: 'SpaceSign',
              logo: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
            },
            mainEntity: {
              '@type': 'SoftwareApplication',
              name: 'SpaceSign AI Platform',
              applicationCategory: 'Contract Management Software',
              operatingSystem: 'Web',
              description: 'AI-powered contract intelligence and electronic signature platform combining document chat, risk assessment, and secure digital signing.',
              url: 'https://space-sign.ai',
              image: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
              downloadUrl: 'https://space-sign.ai',
              softwareRequirements: 'Web Browser',
              permissions: 'Document Management, Electronic Signatures',
            },
            isBasedOn: {
              '@type': 'SoftwareApplication',
              name: 'VeritasGraph',
              applicationCategory: 'KnowledgeGraph',
              description: 'Knowledge-graph-powered source-attribution framework for attributed AI insights.',
              url: 'https://space-sign.ai/trust',
            },
          })}
        </Script>
        <Script id="veritasgraph-schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            '@id': 'https://space-sign.ai/trust#veritasgraph',
            name: 'VeritasGraph',
            alternateName: 'VeritasGraph Source Attribution Framework',
            applicationCategory: ['BusinessApplication', 'KnowledgeManagement'],
            description: 'Knowledge-graph-powered source-attribution framework that makes every AI signage analytics recommendation traceable. Every recommendation shows its source — from raw data ingest through knowledge-graph assembly to attributed output.',
            url: 'https://space-sign.ai/trust',
            softwareHelp: {
              '@type': 'CreativeWork',
              name: 'VeritasGraph Documentation',
              url: 'https://space-sign.ai/trust',
            },
            isPartOf: {
              '@type': 'SoftwareApplication',
              name: 'SpaceSign AI Platform',
              url: 'https://space-sign.ai',
            },
            featureList: [
              'Knowledge-Graph Source Attribution',
              'Attributed AI Insights',
              'Full Data Lineage',
              'Auditable Reasoning Paths',
              'Entity-Relationship Mapping',
            ],
            operatingSystem: 'Web-based',
            subjectOf: {
              '@type': 'WebPage',
              name: 'Trust & Source Attribution — AI Signage Analytics',
              url: 'https://space-sign.ai/trust',
            },
          })}
        </Script>
        <script
          id="global-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is SpaceSign?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'SpaceSign is an AI-powered contract analysis and electronic signature platform that combines document chat, risk detection, clause insights, and unlimited digital signing for businesses of all sizes.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is SpaceSign compliant with e-signature laws?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. SpaceSign is compliant with the ESIGN Act, UETA, eIDAS, and PIPEDA regulations, making its electronic signatures legally binding across major jurisdictions including the US, EU, Canada, and 50+ countries.',
                },
              },
              {
                '@type': 'Question',
                name: 'How does SpaceSign\'s AI contract analysis work?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'SpaceSign uses natural language processing to automatically extract clauses, detect risks, identify key dates, and provide conversational document chat. Users can ask questions about their contracts and receive instant, cited answers.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does SpaceSign cost?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'SpaceSign offers plans starting at $7/month for individuals, $10/month for teams (Lite), and $15/month for businesses (Pro). A free trial is available for all plans with no credit card required.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is SpaceSign secure?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. SpaceSign provides SOC 2 Type II certification, HIPAA compliance, AES-256 encryption, TLS 1.3, role-based access controls, and tamper-evident audit trails. Self-hosting options are available for enterprise customers.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I migrate from DocuSign or Adobe Sign to SpaceSign?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. You can upload existing PDF documents from DocuSign, Adobe Sign, or PandaDoc directly to SpaceSign. The platform supports PDF import and provides migration assistance for enterprise customers.',
                },
              },
              {
                '@type': 'Question',
                name: 'What integrations does SpaceSign offer?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'SpaceSign offers 900+ integrations including Salesforce, HubSpot, Slack, Google Workspace, Microsoft 365, and more via API, Zapier, and native connectors. All plans include API access.',
                },
              },
            ],
            }),
          }}
        />
        <script
          id="global-service-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/electronic-signature-software#service',
              serviceType: 'Electronic Signature',
              name: 'SpaceSign E-Signature',
              description:
                'AI-powered electronic signature platform enabling secure, legally binding document signing with automated field detection, role-based workflows, and tamper-evident audit trails.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/electronic-signature-software',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/products/iam#service',
              serviceType: 'Contract Lifecycle Management',
              name: 'SpaceSign Contract Lifecycle Management',
              description:
                'End-to-end contract lifecycle management with AI clause extraction, automated renewal tracking, obligation monitoring, and team collaboration workflows.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/products/iam',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/ai-contract-analysis#service',
              serviceType: 'AI Contract Analysis',
              name: 'SpaceSign AI Contract Analysis',
              description:
                'AI-powered contract review that automatically extracts clauses, detects risks, identifies key obligations, and provides conversational document chat with cited answers.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/ai-contract-analysis',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/products/ai-document-intelligence#service',
              serviceType: 'Document Intelligence',
              name: 'SpaceSign Document Intelligence',
              description:
                'Automated document analysis using AI to read, understand, and extract insights from contracts, NDAs, leases, and other business documents with batch processing support.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/products/ai-document-intelligence',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/online-notary-services#service',
              serviceType: 'Online Notarization',
              name: 'SpaceSign Online Notary Services',
              description:
                'Remote Online Notarization (RON) via secure video call with AI-powered pre-notarization document analysis, identity verification, and tamper-evident digital seals.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/online-notary-services',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/products/iam#service-workflow',
              serviceType: 'Contract Workflow Automation',
              name: 'SpaceSign Contract Workflow',
              description:
                'Automated contract workflows with sequential and parallel signing routes, conditional approvals, smart reminders, and real-time status tracking across teams.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/products/iam',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': 'https://space-sign.ai/self-hosted#service',
              serviceType: 'Self-hosted E-signature',
              name: 'SpaceSign Self-hosted E-signature',
              description:
                'Deploy SpaceSign electronic signature and contract intelligence platform on your own infrastructure for maximum data control, compliance, and customization.',
              provider: {
                '@id': 'https://space-sign.ai/#organization',
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Worldwide',
              },
              url: 'https://space-sign.ai/self-hosted',
            },
            ]),
          }}
        />
        <script
          id="global-website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': 'https://space-sign.ai/#website',
            name: 'SpaceSign',
            alternateName: 'Space Sign AI',
            url: 'https://space-sign.ai',
            description:
              'AI-powered contract analysis and electronic signature platform. Analyze documents with AI, detect risks, extract clauses, and sign securely.',
            publisher: {
              '@id': 'https://space-sign.ai/#organization',
              logo: {
                '@type': 'ImageObject',
                url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
              },
            },
            inLanguage: 'en',
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://space-sign.ai/search?q={search_term_string}',
              },
              'query-input': 'required name=search_term_string',
            },
            }),
          }}
        />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `
      <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KCMVX75W"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>
    `,
          }}
        />
        <CopilotKit publicApiKey={process.env.NEXT_PUBLIC_COPILOTKIT_PUBLIC_API_KEY || "ck_pub_f5d5c61fbb7af8f028cc14bc7667f13e"}>
          <Providers>
            <div>{children}</div>
            <SpaceSignCopilot />
            <WhatsAppButton />
            <GlobalBreadcrumbSchema />
          </Providers>
        </CopilotKit>
      </body>
    </html>
  )
}
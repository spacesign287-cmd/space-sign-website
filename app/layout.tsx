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
              'https://space-sign.ai/aboutus',
              'https://sign.spaceaiapp.com',
            ],
            applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
            operatingSystem: 'Web-based',
            releaseDate: '2024-01-01',
            author: {
              '@type': 'Organization',
              name: 'Space AI Inc.',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Space AI Inc.',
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
          })}
        </Script>
        <Script id="global-faq-schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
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
          })}
        </Script>
        <Script id="global-service-schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Electronic Signature Platform',
            name: 'SpaceSign Electronic Signature Software',
            description:
              'AI-powered electronic signature platform enabling secure, legally binding document signing with automated field detection, role-based workflows, and audit trails.',
            provider: {
              '@type': 'Organization',
              name: 'SpaceSign',
              url: 'https://space-sign.ai',
            },
            areaServed: {
              '@type': 'AdministrativeArea',
              name: 'Worldwide',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'SpaceSign Services',
              itemListElement: [
                {
                  '@type': 'OfferCatalog',
                  name: 'Electronic Signature',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Electronic Signature Software',
                        description:
                          'Send documents for signature with AI auto-detection of signature fields, sequential or parallel signing workflows, and tamper-evident seals.',
                        url: 'https://space-sign.ai/electronic-signature-software',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Digital Signature Software',
                        description:
                          'Cryptographically secure digital signatures using PKI encryption, compliant with eIDAS, ESIGN, and UETA for legally binding document execution.',
                        url: 'https://space-sign.ai/digital-signature-software',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'PDF Signing',
                        description:
                          'Upload and sign PDF documents online with draw, type, or upload signature options. Support for multiple signers with sequential or parallel workflows.',
                        url: 'https://space-sign.ai/pdf-sign',
                      },
                    },
                  ],
                },
                {
                  '@type': 'OfferCatalog',
                  name: 'AI Document Intelligence',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'AI Contract Analysis',
                        description:
                          'AI-powered contract review that automatically extracts clauses, detects risks, identifies key obligations, and provides conversational document chat with cited answers.',
                        url: 'https://space-sign.ai/ai-contract-analysis',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'AI Document Review',
                        description:
                          'Automated document analysis using NLP to read, understand, and extract insights from contracts, NDAs, leases, and other business documents.',
                        url: 'https://space-sign.ai/ai-document-review',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Document Chat AI',
                        description:
                          'Conversational AI assistant that answers questions about uploaded documents, providing instant cited responses like a live co-reviewer.',
                        url: 'https://space-sign.ai/products/ai-document-intelligence',
                      },
                    },
                  ],
                },
                {
                  '@type': 'OfferCatalog',
                  name: 'Agreement Management',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Intelligent Agreement Management',
                        description:
                          'End-to-end contract lifecycle management with AI clause extraction, automated renewal tracking, obligation monitoring, and team collaboration workflows.',
                        url: 'https://space-sign.ai/products/iam',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Online Notary Services',
                        description:
                          'Remote Online Notarization (RON) via secure video call with AI-powered pre-notarization document analysis, identity verification, and tamper-evident digital seals.',
                        url: 'https://space-sign.ai/online-notary-services',
                      },
                    },
                  ],
                },
              ],
            },
          })}
        </Script>
        <Script id="global-website-schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'SpaceSign',
            alternateName: 'Space Sign AI',
            url: 'https://space-sign.ai',
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://space-sign.ai/blog?q={search_term_string}',
              },
              'query-input': 'required name=search_term_string',
            },
          })}
        </Script>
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
          </Providers>
        </CopilotKit>
      </body>
    </html>
  )
}
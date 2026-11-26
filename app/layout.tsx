import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { CopilotKit } from '@copilotkit/react-core'
import SpaceSignCopilot from '@/components/SpaceSignCopilot'
import WhatsAppButton from '@/components/WhatsappButton'
import GlobalBreadcrumbSchema from '@/components/GlobalBreadcrumbSchema'
import JsonLd from '@/components/seo/JsonLd'
import {
  organizationSchema,
  webSiteSchema,
  softwareApplicationSchema,
  serviceSchemas,
  editorialTeamSchema,
} from '@/lib/schema'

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
  authors: [{ name: 'Space Sign Editorial Team', url: 'https://space-sign.ai/aboutus' }],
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
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign - AI Contract Analysis & E-Signature Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Space Sign - Digital E-Signature Platform',
    description: 'Fast, secure, and legally binding electronic signatures for your business.',
    images: ['/images/icononly_transparent_nobuffer.png'],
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

        {/*
          Structured data is rendered inline (SSR) so it is present in the
          initial HTML for search and AI crawlers. Reusable builders live in
          lib/schema.ts and read from lib/site.ts. Each entity has a unique
          @id and is emitted once.
        */}
        <JsonLd id="organization-schema" data={organizationSchema()} />
        <JsonLd id="website-schema" data={webSiteSchema()} />
        <JsonLd id="software-schema" data={softwareApplicationSchema()} />
        <JsonLd id="editorial-team-schema" data={editorialTeamSchema()} />
        {serviceSchemas().map((service, index) => (
          <JsonLd key={service['@id']} id={`service-schema-${index}`} data={service} />
        ))}
        <JsonLd
          id="veritasgraph-schema"
          data={{
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            '@id': 'https://space-sign.ai/trust#veritasgraph',
            name: 'VeritasGraph',
            alternateName: 'VeritasGraph Source Attribution Framework',
            applicationCategory: ['BusinessApplication', 'KnowledgeManagement'],
            description:
              'Knowledge-graph-powered source-attribution framework that makes AI recommendations traceable from raw data ingest through knowledge-graph assembly to attributed output.',
            url: 'https://space-sign.ai/trust',
            isPartOf: { '@id': 'https://space-sign.ai/#software' },
            featureList: [
              'Knowledge-Graph Source Attribution',
              'Attributed AI Insights',
              'Full Data Lineage',
              'Auditable Reasoning Paths',
              'Entity-Relationship Mapping',
            ],
            operatingSystem: 'Web-based',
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

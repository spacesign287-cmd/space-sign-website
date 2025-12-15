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
    default: 'Space Sign - Digital E-Signature Platform | Secure Electronic Signatures',
    template: '%s | Space Sign'
  },
  description: 'Space Sign is an AI contract analysis and e-signature platform for digital agreements—not a physical signage company. Detect risk, surface clause insights, and sign securely in one workspace.',
  keywords: [
    'e-signature',
    'digital signature',
    'electronic signature',
    'document signing',
    'online signature',
    'Space Sign',
    'secure signing',
    'digital signing platform',
    'esign software',
    'contract signing',
    'paperless signing',
    'remote signing'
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
    google: 'EjPngu2aN6ikJ728KKOmDzK75VQDfeXi02-sUuPbXJw', 
    other: {
      'ahrefs-site-verification': '51fb8d240ff746e66dbf8d4acbbe0b8508e913ae5227fa71048e08c9141cf939',
    },
  },
  alternates: {
    canonical: 'https://space-sign.ai',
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
            '@type': 'Organization',
            name: 'Space Sign',
            url: 'https://space-sign.ai',
            legalName: 'Space Sign Inc.',
            logo: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
            description:
              'Space Sign is an AI contract intelligence and e-signature SaaS platform that delivers document chat, risk detection, and unlimited signing for SMBs and agencies.',
            sameAs: [
              'https://space-sign.ai/aboutus',
              'https://sign.spaceaiapp.com',
            ],
            contactPoint: [
              {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'info@spaceaiapp.com',
                telephone: '+65 8611 1900',
                areaServed: 'Global',
                availableLanguage: ['en'],
              },
            ],
            brand: {
              '@type': 'SoftwareApplication',
              name: 'Space Sign',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              softwareVersion: '2025.12',
              featureList: [
                'AI Document Chat',
                'Risk Assessment',
                'Clause Extraction',
                'Search Result Highlighting',
              ],
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                url: 'https://space-sign.ai/pricing',
              },
              description:
                'Space Sign combines AI analysis and e-signatures so teams can surface redlines, understand indemnification, and sign with confidence.',
              url: 'https://space-sign.ai',
              image: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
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
            <Header />
            <div>{children}</div>
            <SpaceSignCopilot/>
            <WhatsAppButton/>
            <Footer />
          </Providers>
        </CopilotKit>
      </body>
    </html>
  )
}
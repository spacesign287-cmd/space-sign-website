import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Providers } from './providers'
import Script from 'next/script';
// import Footer from '@/components/Footer' // We'll add this once you share footer code

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://space-sign.com'), 
  title: {
    default: 'Space Sign - Digital E-Signature Platform | Secure Electronic Signatures',
    template: '%s | Space Sign'
  },
  description: 'Space Sign is a powerful digital e-signature platform that makes signing documents fast, secure, and legally binding. Sign documents from anywhere with our cloud-based solution.',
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
    url: 'https://space-sign.com',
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
    //google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://space-sign.com',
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
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JN6D5W6FNR"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JN6D5W6FNR');
          `}
        </Script>
      </head>
      <body className="antialiased">
        <Providers>
        <Header />
        
        {/* Main content wrapper with padding for fixed header */}
        <div>
          {children}
        </div>
        
        <Footer />
        {/* Uncomment this when you add Footer component */}
        </Providers>
      </body>
    </html>
  )
}
import Features from '@/components/FeaturesSection'
import FeaturesShowcase from '@/components/FeaturesShowcase'
import Hero from '@/components/Hero'
import Integrations from '@/components/Integrations'
import IntegrationSignature from '@/components/IntegrationSignature'
import FAQ from '@/components/SpaceSignFAQ'
import AILayerShowcase from '@/components/AILayerShowcase'
import BrandFAQ from '@/components/BrandFAQ'
import EnglishWrapper from '@/components/EnglishWrapper'
import Script from 'next/script'
import type { Metadata } from 'next'
import BlogPreview from '@/components/BlogPreview'
import GlobalPresence from '@/components/GlobalPresence'
import EnterpriseTrustBar from '@/components/EnterpriseTrustBar'
 

export const metadata: Metadata = {
  title: 'AI Contract Analysis & Electronic Signature Platform',
  description: 'AI-powered contract analysis and electronic signature platform. Detect risk, analyze clauses, sign securely, and manage digital contracts in one workspace. Free trial for SMBs and enterprises.',

  openGraph: {
    title: 'AI Contract Analysis & Electronic Signature Platform | SpaceSign',
    description: 'AI-powered contract analysis and electronic signature platform. Detect risk, analyze clauses, and sign securely in one workspace.',
    type: 'website',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/spacesign-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign AI Contract Analysis and Electronic Signature Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Contract Analysis & Electronic Signature Platform | SpaceSign',
    description: 'AI-powered contract analysis and electronic signature platform. Free trial available.',
    images: ['/images/spacesign-twitter-card.jpg'],
    creator: '@spacesign',
    site: '@spacesign',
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
  alternates: {
        canonical: '/',
        languages: {
            'en': 'https://space-sign.ai',
            'de': 'https://space-sign.ai/de',
            'ja': 'https://space-sign.ai/ja-jp',
            'zh': 'https://space-sign.ai/chinese',
            'x-default': 'https://space-sign.ai',
        },
    },
  category: 'Business Software',
  classification: 'AI Contract Analysis and Electronic Signature Platform',
  keywords: [
    // Primary high-intent keywords
    'AI contract analysis software',
    'electronic signature platform',
    'digital signature software',
    'contract management system',
    'document automation tool',
    // AI-focused keywords
    'AI document intelligence',
    'contract risk detection',
    'clause extraction software',
    'AI contract review automation',
    'document chat AI',
    // Core e-signature terms
    'electronic signature solution',
    'digital contract signing',
    'secure online signatures',
    'automated document workflow',
    'digital signing platform for SMBs',
    // Brand and competitive terms
    'SpaceSign',
    'Space Sign AI',
    'contract intelligence platform',
    'AI-powered esignature',
    'free digital signature trial',
  ],
}

export default function Home() {
  return (
    <EnglishWrapper>
      <main className="overflow-x-hidden">
        {/* Hero Section with AI Contract Analysis & E-Signatures */}
        <section
          className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4"
          role="banner"
          aria-label="SpaceSign AI Contract Analysis and Electronic Signature Platform"
        >
          <Hero />

           {/* Quantified experience signals for E-E-A-T */}
           <section aria-label="SpaceSign experience" className="py-12 bg-white/80">
             <div className="container mx-auto max-w-4xl px-4 text-center">
               <p className="text-lg text-gray-700">
                 Built by a team with 7+ years of combined experience in digital signing and AI, delivering solutions for 500+ organizations and processing 10,000+ documents with 99.9% uptime.
               </p>
             </div>
           </section>
<br />
           {/* Brand Trust Section */}
          <aside aria-label="Brand partnerships and FAQ">
            <BrandFAQ />
          </aside>

          {/* Product Features Showcase */}
          <section aria-label="AI-powered features showcase">
            <FeaturesShowcase />
          </section>

          {/* Core Platform Features */}
          <section aria-label="Contract management and signature features">
            <Features />
          </section>

          {/* Integration Capabilities */}
          <section aria-label="Integration and signature solutions">
            <IntegrationSignature />
          </section>

          {/* AI Intelligence Platform */}
          <section aria-label="AI contract analysis capabilities">
            <AILayerShowcase
              title="SpacE-Sign AI for Every Agreement"
              description="Document Assistant, clause analysis, conversational follow-ups, and repository search highlighting now ship inside SpaceSign so teams move from upload to answer in seconds."
              bullets={[
                'Securely reference every message with audit-ready citations.',
                'Surface blockers before handoffs with automated risk insights.',
                'Launch the AI experience directly from any deal room or template.',
              ]}
              align="left"
            />
          </section>

          {/* Third-party Integrations */}
          <section aria-label="Software integrations and partnerships">
            <Integrations />
          </section>

          {/* TODO(Product):
          // Add trust/social proof section here once testimonials or reviews are available,
          // including a waitlist CTA:
          // "Looking for ready-to-use agreements? Join the Contract Starter Kit waitlist."
          // linking to /contract-starter-kit.
          */}

          {/* Enterprise Deployment, Support & Security */}
          <EnterpriseTrustBar locale="en" />

          {/* Global Presence Section */}
          <GlobalPresence locale="en" />

          {/* Frequently Asked Questions */}
          <section aria-label="Frequently asked questions about SpaceSign">
            <FAQ />
          </section>
        </section>

        {/* Blog Preview Section */}
        <section aria-label="Latest insights from SpaceSign blog" className="w-full">
          <BlogPreview />
        </section>

        {/* FAQPage JSON-LD Schema */}
        <Script
          id="faq-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How secure is Space Sign for my documents?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Space Sign prioritizes top-tier security. We utilize end-to-end encryption for all documents and data, secure authentication protocols, and adhere to industry best practices to protect your information and ensure document integrity."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does Space Sign comply with e-signature regulations?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely. Space Sign is designed to be compliant with major global e-signature laws and regulations, including ESIGN Act, UETA, and eIDAS, ensuring the legal validity and enforceability of your signed documents."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I integrate Space Sign with my existing business tools?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Space Sign is built for seamless integration into your tech stack. Connect with countless services via Zapier, build custom workflows using webhooks, or leverage our powerful and flexible API for bespoke solutions."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What happens if I need to cancel or modify a sent document?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "As a sender, you have full control. You can easily delete sent documents, invalidate signing links, and remove recipients if they haven't signed yet. Our platform ensures flexibility throughout the document lifecycle."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is Space Sign suitable for both small businesses and enterprises?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, Space Sign is designed for scalability. From solo entrepreneurs and small teams needing efficient e-signing to large enterprises requiring advanced integrations and compliance, our platform adapts to your needs."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What kind of support does Space Sign offer?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We offer comprehensive support including an extensive knowledge base, video tutorials, and direct support channels. For premium plans, dedicated account management and priority support are available."
                  }
                }
              ]
            })
          }}
        />
      </main>
    </EnglishWrapper>
  )
}
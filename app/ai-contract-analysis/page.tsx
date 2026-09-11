import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Contract Analysis Software — Smart Contract Review & Risk Detection',
  description: 'AI contract analysis software that reviews contracts in seconds. Detect risks, extract clauses, and get plain-language summaries with SpaceSign\'s AI-powered contract intelligence.',
  keywords: [
    'AI contract analysis software',
    'AI contract review tool',
    'contract analysis AI',
    'AI-powered contract review',
    'automated contract analysis',
    'contract risk detection AI',
    'AI clause extraction',
    'contract intelligence software',
    'AI legal document review',
    'smart contract analysis',
    'AI contract summarization',
    'contract risk assessment tool',
    'AI document analysis for contracts',
    'contract review automation',
    'SpaceSign AI contract analysis',
  ],
  openGraph: {
  title: 'AI Contract Analysis Software | Risk Detection & Review',
    description: 'AI contract analysis software that reviews contracts in seconds. Detect risks, extract clauses, and get plain-language summaries.',
    type: 'website',
    siteName: 'SpaceSign',
    url: 'https://space-sign.ai/ai-contract-analysis',
    images: [
      {
        url: '/images/spacesign-ai-contract-analysis-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign AI Contract Analysis Software',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Contract Analysis Software — Smart Contract Review',
    description: 'AI contract analysis software that reviews contracts in seconds. Detect risks, extract clauses, and get plain-language summaries.',
    images: ['/images/spacesign-ai-contract-analysis-twitter.jpg'],
    creator: '@spacesign',
  },
  alternates: {
    canonical: '/ai-contract-analysis',
    languages: {
      'en': 'https://space-sign.ai/ai-contract-analysis',
      'de': 'https://space-sign.ai/de/ki-vertragsanalyse',
      'ja': 'https://space-sign.ai/ja-jp/ai-contract-analysis',
      'zh': 'https://space-sign.ai/chinese/ai-contract-analysis',
      'x-default': 'https://space-sign.ai/ai-contract-analysis',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': 160,
    },
  },
  category: 'AI Contract Analysis Software',
  classification: 'AI-Powered Contract Intelligence and Risk Detection Platform',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'Product'],
  name: 'SpaceSign AI Contract Analysis',
  alternateName: 'SpaceSign AI Contract Review',
  description: 'AI-powered contract analysis software that reviews contracts in seconds, detects risks, extracts key clauses, and provides plain-language summaries for faster decision-making.',
  applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
  operatingSystem: 'Web-based',
  url: 'https://space-sign.ai/ai-contract-analysis',
  image: 'https://space-sign.ai/images/spacesign-ai-contract-analysis-hero.jpg',
  author: {
    '@id': 'https://space-sign.ai/#organization',
  },
  publisher: {
    '@id': 'https://space-sign.ai/#organization',
  },
  featureList: [
    'AI-Powered Contract Review',
    'Risk Detection & Alerts',
    'Clause Extraction & Classification',
    'Plain-Language Contract Summaries',
    'Document Chat with AI',
    'Contract Comparison Analysis',
    'Obligation Tracking',
    'Compliance Scoring',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    priceValidUntil: '2025-12-31',
    availability: 'https://schema.org/InStock',
    url: 'https://space-sign.ai/pricing',
    description: 'Free trial with premium plans available',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '185',
    reviewCount: '156',
  },
  mainEntity: {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is AI contract analysis?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AI contract analysis uses artificial intelligence to automatically review contracts, identify risks, extract key clauses, and provide plain-language summaries — reducing manual review time from hours to seconds.',
        },
      },
      {
        '@type': 'Question',
        name: 'How accurate is AI contract review?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'SpaceSign\'s AI achieves 95%+ accuracy on clause identification and risk detection. It\'s designed to work alongside human reviewers, flagging issues for expert attention rather than replacing legal judgment.',
        },
      },
      {
        '@type': 'Question',
        name: 'What types of contracts can AI analyze?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AI can analyze NDAs, service agreements, employment contracts, vendor agreements, SaaS terms, licensing deals, and most standard business contracts across industries.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is AI contract analysis secure?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. SpaceSign uses enterprise-grade encryption, SOC 2 compliance, and never trains AI models on your data. Your contracts remain confidential and secure.',
        },
      },
    ],
  },
};

export default function AIContractAnalysisPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BreadcrumbSchema items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'AI Contract Analysis', url: 'https://space-sign.ai/ai-contract-analysis' },
        ]} />

        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-6 pt-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <a href="/" className="hover:text-purple-600 transition-colors">
                Home
              </a>
            </li>
            <li>
              <span className="mx-2">/</span>
            </li>
            <li>
              <span className="text-purple-600 font-medium">AI Contract Analysis</span>
            </li>
          </ol>
        </nav>

        <article role="main" aria-label="AI Contract Analysis Software" className="container mx-auto max-w-7xl px-6 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              AI Contract Analysis Software
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Review contracts in seconds, not hours. SpaceSign&apos;s AI analyzes documents, detects risks, extracts key clauses, and delivers plain-language summaries — so your team can focus on what matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://sign.spaceaiapp.com"
                className="inline-flex items-center justify-center px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Start Free Trial
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              >
                View Pricing
              </a>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                title: 'Instant Contract Review',
                description: 'Upload any contract and get a comprehensive AI analysis in seconds — risk scores, key terms, and actionable insights.',
              },
              {
                title: 'Risk Detection',
                description: 'Automatically flag unusual clauses, missing protections, and potential legal risks before you sign.',
              },
              {
                title: 'Clause Extraction',
                description: 'AI identifies and categorizes important clauses including indemnification, termination, liability, and payment terms.',
              },
              {
                title: 'Plain-Language Summaries',
                description: 'Complex legal language translated into clear, easy-to-understand summaries anyone on your team can review.',
              },
            ].map((feature) => (
              <div key={feature.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              How AI Contract Analysis Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Upload Your Contract',
                  description: 'Drag and drop any PDF, Word doc, or text file. SpaceSign supports all major contract formats.',
                },
                {
                  step: '02',
                  title: 'AI Analyzes in Seconds',
                  description: 'Our AI reads every clause, compares against industry benchmarks, and identifies risks and opportunities.',
                },
                {
                  step: '03',
                  title: 'Get Actionable Insights',
                  description: 'Review a clear summary with risk scores, flagged clauses, and recommended actions — then share with your team.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-full text-lg font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: 'What is AI contract analysis?',
                  answer: 'AI contract analysis uses artificial intelligence to automatically review contracts, identify risks, extract key clauses, and provide plain-language summaries — reducing manual review time from hours to seconds.',
                },
                {
                  question: 'How accurate is AI contract review?',
                  answer: 'SpaceSign\'s AI achieves 95%+ accuracy on clause identification and risk detection. It\'s designed to work alongside human reviewers, flagging issues for expert attention rather than replacing legal judgment.',
                },
                {
                  question: 'What types of contracts can AI analyze?',
                  answer: 'AI can analyze NDAs, service agreements, employment contracts, vendor agreements, SaaS terms, licensing deals, and most standard business contracts across industries.',
                },
                {
                  question: 'Is AI contract analysis secure?',
                  answer: 'Yes. SpaceSign uses enterprise-grade encryption, SOC 2 compliance, and never trains AI models on your data. Your contracts remain confidential and secure.',
                },
              ].map((faq) => (
                <details key={faq.question} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    {faq.question}
                    <span className="text-purple-600 text-xl">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Analyze Contracts with AI?
            </h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Join thousands of teams using SpaceSign to review contracts faster, catch risks earlier, and close deals with confidence.
            </p>
            <a
              href="https://sign.spaceaiapp.com"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              Start Free Trial
            </a>
          </div>
        </article>
      </main>
    </EnglishWrapper>
  );
}

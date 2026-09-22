import VeritasGraphTrust from "@/components/VeritasGraphTrust";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: "Trust & Source Attribution — AI Signage Analytics | space-sign.ai",
  description: "See how every signage recommendation traces back to its source. VeritasGraph-powered attributed AI insights with full knowledge-graph transparency.",
  keywords: "AI signage analytics, attributed AI insights, knowledge-graph signage, source attribution, VeritasGraph, signage intelligence",
  openGraph: {
    title: "Trust & Source Attribution — AI Signage Analytics",
    description: "See how every signage recommendation traces back to its source. VeritasGraph-powered attributed AI insights with full knowledge-graph transparency.",
    type: "article",
    url: "/trust",
    siteName: "space-sign.ai",
  },
  alternates: {
    canonical: 'https://space-sign.ai/trust',
    languages: {
      'x-default': 'https://space-sign.ai/trust',
    },
  },
};

export default function TrustPage() {
  return (
    <EnglishWrapper>
      <Script id="trust-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Trust & Source Attribution",
          "description": "How every signage recommendation traces back to its source data",
          "url": "https://space-sign.ai/trust",
          "publisher": {
            "@type": "Organization",
            "name": "Space Sign AI",
            "url": "https://space-sign.ai",
            "logo": {
              "@type": "ImageObject",
              "url": "https://space-sign.ai/images/icononly_transparent_nobuffer.png",
            },
          },
          "mainEntity": {
            "@type": "SoftwareApplication",
            "name": "VeritasGraph",
            "applicationCategory": "BusinessApplication",
            "description": "Knowledge-graph-powered signage intelligence with full source attribution",
            "url": "https://space-sign.ai/trust",
          },
        })}
      </Script>
      <Script id="trust-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How does VeritasGraph source attribution work?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "VeritasGraph assembles data points into a knowledge graph where each entity and relationship is tracked. When the AI generates a recommendation, the full chain — from raw data ingest through knowledge-graph assembly to the final output — is preserved. Every recommendation carries a source ID, timestamp, and data-origin record so you can trace it back to its originating data.",
              },
            },
            {
              "@type": "Question",
              "name": "What is knowledge-graph signage?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Knowledge-graph signage is an approach where signals (locations, audiences, performance metrics) are represented as nodes and their relationships as edges. Unlike traditional analytics that treats each data point in isolation, a knowledge graph preserves context — so every recommendation carries its full relational structure.",
              },
            },
            {
              "@type": "Question",
              "name": "How does the website verify AI answers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every AI output from Space Sign goes through the VeritasGraph pipeline: data is ingested with its source timestamp, assembled into a knowledge graph, processed by the analytics engine, and delivered as an attributed output. Users can click through any insight to see the original data point, the model that used it, and the reasoning path from raw signal to recommendation.",
              },
            },
            {
              "@type": "Question",
              "name": "What are attributed AI insights?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Attributed AI insights are recommendations that carry their full source chain. Instead of a black-box output, you see which data points contributed, which knowledge-graph edges carried weight, and the confidence score behind the recommendation. Attribution is built into the architecture.",
              },
            },
            {
              "@type": "Question",
              "name": "Can I see the reasoning path behind a recommendation?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The VeritasGraph reasoning path is a 5-step flow: Data Ingest, Knowledge Graph Assembly, Model Processing, Attributed Output, and User Verification. Click any insight in the dashboard to trace the full path from raw data point to the recommendation on your screen.",
              },
            },
            {
              "@type": "Question",
              "name": "How is VeritasGraph different from black-box AI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Black-box AI delivers outputs without exposing how they were derived. VeritasGraph does the opposite: every transformation step is logged, every entity and relationship in the graph is visible, and every recommendation links back to its source data. Transparency, attribution, and verifiability are architectural commitments.",
              },
            },
          ],
        })}
      </Script>
      <main className="min-h-screen grid-pattern-bg">
        <VeritasGraphTrust />
      </main>
    </EnglishWrapper>
  );
}

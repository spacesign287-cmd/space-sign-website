import IntelligentAgreementManagement from "@/components/intelligentAgreementManagement";
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Intelligent Agreement Management',
  description: `'Discover Space Sign's intelligent agreement management solutions for streamlined contract lifecycle management and enhanced document workflows.'`,
  alternates: {
        canonical: '/products/iam',
        languages: {
            'en': 'https://space-sign.ai/products/iam',
            'de': 'https://space-sign.ai/de/products/iam',
            'ja': 'https://space-sign.ai/ja-jp/products/iam',
            'zh': 'https://space-sign.ai/chinese/products/iam',
            'x-default': 'https://space-sign.ai/products/iam',
        },
    },
};
export default function IamPage() {
  return (
    <EnglishWrapper>
      <Script id="iam-software-ld" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'SpaceSign Intelligent Agreement Management',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web-based',
          description: 'AI-powered agreement management platform combining contract lifecycle management, automated workflows, intelligent review, and governance for the full contract lifecycle.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            priceValidUntil: '2026-12-31',
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            bestRating: '5',
            worstRating: '1',
            ratingCount: '1250',
            reviewCount: '1127',
          },
          featureList: [
            'Contract lifecycle management',
            'AI contract review',
            'Automated workflows',
            'Clause extraction',
            'Risk detection',
            'Renewal management',
            'Audit trails',
          ],
        })}
      </Script>
      <main className="min-h-screen grid-pattern-bg">
          <IntelligentAgreementManagement />
      </main>
    </EnglishWrapper>
  );
}
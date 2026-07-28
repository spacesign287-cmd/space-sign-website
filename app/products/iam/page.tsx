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
          description: 'AI-powered agreement management combining contract lifecycle management, automated workflows, intelligent review, and governance — all in one platform.',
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
      <Script id="iam-faq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is Intelligent Agreement Management (IAM)?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Intelligent Agreement Management (IAM) is a comprehensive contract lifecycle management platform that combines AI-powered contract review, automated workflows, clause extraction, risk detection, renewal management, and governance — all in one unified system. SpaceSign IAM helps businesses create, negotiate, approve, sign, and manage agreements more efficiently.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does AI automate contract review in IAM?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign IAM uses AI to automatically review contracts against predefined playbooks and policies. It identifies risky clauses, deviations from standard terms, missing provisions, and compliance issues. The AI provides plain-language recommendations and suggested redlines, reducing review time from hours to minutes.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I manage contract renewals and expirations?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, SpaceSign IAM includes automated renewal management with configurable alerts and notifications. You can set reminders days or months before contract expiration, automate renewal approvals, and track all renewal activities from a centralized dashboard.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does clause extraction benefit my business?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Clause extraction automatically identifies and categorizes key contract provisions such as termination, confidentiality, indemnification, auto-renewal, and force majeure. This enables instant visibility into obligations across your entire contract portfolio, supports compliance audits, and helps negotiate better terms.',
              },
            },
            {
              '@type': 'Question',
              name: 'What types of agreements can I manage with IAM?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign IAM supports all common agreement types including vendor contracts, customer agreements, NDAs, employment contracts, lease agreements, SaaS subscriptions, partnership agreements, service level agreements, and procurement contracts.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does IAM integrate with existing business tools?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, SpaceSign IAM offers API-based integrations with popular CRM, ERP, and productivity platforms including Salesforce, HubSpot, and Slack. You can trigger contract workflows directly from your existing tools and sync agreement data across your tech stack.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is there a free trial for Intelligent Agreement Management?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, SpaceSign offers a free trial of the IAM platform so you can experience AI-powered contract management firsthand. The free tier includes document upload, AI contract review, clause extraction, and basic workflow automation.',
              },
            },
          ],
        })}
      </Script>
      <main className="min-h-screen grid-pattern-bg">
          <IntelligentAgreementManagement />
      </main>
    </EnglishWrapper>
  );
}
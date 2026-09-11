import CaseStudyPost from '@/components/CaseStudyPost';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';
import { caseStudiesData } from '../caseStudiesData';

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudiesData[slug];

  if (!study) {
    return {
      title: 'Case Study Not Found | Space Sign',
    };
  }

  return {
    title: `${study.title} | Space Sign Case Study`,
    description: study.description,
    keywords: study.keywords,
    alternates: {
      canonical: `/case-studies/${slug}`,
      languages: {
        'en': `https://space-sign.ai/case-studies/${slug}`,
        'x-default': `https://space-sign.ai/case-studies/${slug}`,
      },
    },
    openGraph: {
      title: study.title,
      description: study.description,
      type: 'article',
      publishedTime: study.date,
      authors: [study.author],
      tags: study.tags,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudiesData[slug];

  if (!study) {
    return (
      <EnglishWrapper>
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Case Study Not Found</h1>
            <p className="text-gray-600 mb-8">The case study you&apos;re looking for doesn&apos;t exist.</p>
            <a href="/case-studies" className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700">
              Back to Case Studies
            </a>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  const wordCount = study.content.split(/\s+/).filter(word => word.length > 0).length;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": study.title,
    "description": study.description,
    "image": study.image || "https://space-sign.ai/images/spacesign-og-image.jpg",
    "datePublished": study.date,
    "dateModified": study.lastModified || study.date,
    "author": {
      "@type": "Person",
      "name": study.author,
      "jobTitle": study.authorRole,
      "url": `https://space-sign.ai/author/${study.author.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()}`
    },
    "publisher": {
      "@id": "https://space-sign.ai/#organization"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://space-sign.ai/case-studies/${slug}`
    },
    "wordCount": wordCount,
    "keywords": study.keywords.join(', '),
    "articleSection": study.category,
    "articleBody": study.content.substring(0, 500) + "..."
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Case Studies', url: 'https://space-sign.ai/case-studies' },
            { name: study.title, url: `https://space-sign.ai/case-studies/${slug}` }
          ]}
        />

        <Script
          id="case-study-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema)
          }}
        />

        <CaseStudyPost post={study} slug={slug} />
      </main>
    </EnglishWrapper>
  );
}

export async function generateStaticParams() {
  return Object.keys(caseStudiesData).map((slug) => ({
    slug,
  }));
}

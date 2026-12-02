import BlogPost from '@/components/BlogPost';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Link from 'next/link';
import type { Metadata } from 'next';
import { articlesData } from '../articlesData';
import { authors } from '@/data/authors';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: 'Article Not Found | Space Sign',
    };
  }

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: `/resources/articles/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
      url: `https://space-sign.ai/resources/articles/${slug}`,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return (
      <EnglishWrapper>
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Article Not Found
            </h1>
            <p className="text-gray-600 mb-8">
              The article you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/resources/articles"
              className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700"
            >
              Back to Articles
            </Link>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  const wordCount = article.content
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

  const toIsoDate = (value: string) => {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime())
      ? value
      : parsed.toISOString().split('T')[0];
  };

  const imageUrl = article.image
    ? article.image.startsWith('http')
      ? article.image
      : `https://space-sign.ai${article.image.startsWith('/') ? '' : '/'}${article.image}`
    : 'https://space-sign.ai/images/icononly_transparent_nobuffer.png';

  const matchedAuthor = Object.values(authors).find(
    (author) => author.name === article.author,
  );
  const authorSlug =
    matchedAuthor?.slug ??
    article.author
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

  const authorNode = matchedAuthor?.verified
    ? {
        '@type': 'Person',
        '@id': `https://space-sign.ai/author/${authorSlug}#person`,
        name: article.author,
        jobTitle: article.authorRole,
        url: `https://space-sign.ai/author/${authorSlug}`,
      }
    : { '@id': 'https://space-sign.ai/#editorial-team' };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `https://space-sign.ai/resources/articles/${slug}#article`,
    headline: article.title,
    description: article.description,
    image: imageUrl,
    datePublished: toIsoDate(article.date),
    dateModified: toIsoDate(article.lastModified || article.date),
    author: authorNode,
    publisher: {
      '@id': 'https://space-sign.ai/#organization',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://space-sign.ai/resources/articles/${slug}`,
    },
    isPartOf: {
      '@id': 'https://space-sign.ai/#website',
    },
    wordCount,
    keywords: article.keywords.join(', '),
    articleSection: article.category,
    inLanguage: 'en',
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Resources', url: 'https://space-sign.ai/resources' },
            {
              name: 'Articles',
              url: 'https://space-sign.ai/resources/articles',
            },
            {
              name: article.title,
              url: `https://space-sign.ai/resources/articles/${slug}`,
            },
          ]}
        />

        <script
          id="article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />

        <BlogPost post={article} slug={slug} />
      </main>
    </EnglishWrapper>
  );
}

export async function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.slug,
  }));
}

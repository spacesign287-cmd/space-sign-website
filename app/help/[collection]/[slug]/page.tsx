import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EnglishWrapper from '@/components/EnglishWrapper';
import ArticlePage from '@/components/help/ArticlePage';
import JsonLd from '@/components/seo/JsonLd';
import {
  getArticle,
  getArticleStaticParams,
  getCollection,
} from '@/data/help-center';

type Props = {
  params: Promise<{ collection: string; slug: string }>;
};

export function generateStaticParams() {
  return getArticleStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { collection: collectionKey, slug } = await params;
  const collection = getCollection(collectionKey);
  const article = getArticle(collectionKey, slug);

  if (!collection || !article) {
    return { title: 'Help Article Not Found | SpaceSign' };
  }

  const title = `${article.title} | SpaceSign Help Center`;
  const url = `https://space-sign.ai/help/${collection.key}/${article.slug}`;

  return {
    title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: `/help/${collection.key}/${article.slug}`,
      languages: {
        en: url,
        'x-default': url,
      },
    },
    openGraph: {
      title,
      description: article.description,
      url,
      type: 'article',
      modifiedTime: article.updated,
      section: collection.title,
      tags: article.keywords,
      images: [
        {
          url: '/images/icononly_transparent_nobuffer.png',
          width: 512,
          height: 512,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function HelpArticlePage({ params }: Props) {
  const { collection: collectionKey, slug } = await params;
  const collection = getCollection(collectionKey);
  const article = getArticle(collectionKey, slug);

  if (!collection || !article) {
    notFound();
  }

  const index = collection.articles.findIndex((item) => item.slug === article.slug);
  const previous = index > 0 ? collection.articles[index - 1] : undefined;
  const next =
    index >= 0 && index < collection.articles.length - 1
      ? collection.articles[index + 1]
      : undefined;

  const url = `https://space-sign.ai/help/${collection.key}/${article.slug}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    url,
    inLanguage: 'en',
    dateModified: article.updated,
    keywords: article.keywords.join(', '),
    articleSection: collection.title,
    proficiencyLevel: 'Beginner',
    author: {
      '@type': 'Organization',
      name: 'Space Sign Editorial Team',
      url: 'https://space-sign.ai/aboutus',
    },
    publisher: { '@id': 'https://space-sign.ai/#organization' },
    isPartOf: { '@id': `https://space-sign.ai/help/${collection.key}#collection` },
    mainEntityOfPage: url,
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <JsonLd id="help-article-schema" data={schema} />
        <ArticlePage
          collection={collection}
          article={article}
          previous={previous}
          next={next}
        />
      </main>
    </EnglishWrapper>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EnglishWrapper from '@/components/EnglishWrapper';
import CollectionIndex from '@/components/help/CollectionIndex';
import JsonLd from '@/components/seo/JsonLd';
import { getCollection, getCollectionStaticParams } from '@/data/help-center';

type Props = {
  params: Promise<{ collection: string }>;
};

export function generateStaticParams() {
  return getCollectionStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { collection: collectionKey } = await params;
  const collection = getCollection(collectionKey);

  if (!collection) {
    return { title: 'Help Section Not Found | SpaceSign' };
  }

  const title = `${collection.title} | SpaceSign Help Center`;
  const url = `https://space-sign.ai/help/${collection.key}`;

  return {
    title,
    description: collection.description,
    alternates: {
      canonical: `/help/${collection.key}`,
      languages: {
        en: url,
        'x-default': url,
      },
    },
    openGraph: {
      title,
      description: collection.description,
      url,
      type: 'website',
      images: [
        {
          url: '/images/icononly_transparent_nobuffer.png',
          width: 512,
          height: 512,
          alt: `${collection.title} - SpaceSign Help Center`,
        },
      ],
    },
  };
}

export default async function HelpCollectionPage({ params }: Props) {
  const { collection: collectionKey } = await params;
  const collection = getCollection(collectionKey);

  if (!collection) {
    notFound();
  }

  const url = `https://space-sign.ai/help/${collection.key}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name: `${collection.title} - SpaceSign Help Center`,
    description: collection.description,
    url,
    inLanguage: 'en',
    isPartOf: { '@id': 'https://space-sign.ai/help#collection' },
    hasPart: collection.articles.map((article) => ({
      '@type': 'TechArticle',
      headline: article.title,
      description: article.description,
      url: `${url}/${article.slug}`,
    })),
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <JsonLd id="help-collection-detail-schema" data={schema} />
        <CollectionIndex collection={collection} />
      </main>
    </EnglishWrapper>
  );
}

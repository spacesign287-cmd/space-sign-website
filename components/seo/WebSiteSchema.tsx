import Script from 'next/script';

interface SearchAction {
  '@type': 'SearchAction';
  target: {
    '@type': 'EntryPoint';
    urlTemplate: string;
  };
  'query-input': string;
}

interface WebSiteSchemaProps {
  name?: string;
  alternateName?: string;
  url?: string;
  description?: string;
  publisher?: {
    '@type': 'Organization';
    name: string;
    logo?: {
      '@type': 'ImageObject';
      url: string;
    };
  };
  potentialAction?: SearchAction;
}

export default function WebSiteSchema({
  name = 'SpaceSign',
  alternateName = 'Space Sign AI',
  url = 'https://space-sign.ai',
  description = 'AI-powered contract analysis and electronic signature platform. Analyze documents with AI, detect risks, extract clauses, and sign securely.',
  publisher = {
    '@type': 'Organization',
    name: 'SpaceSign',
    logo: {
      '@type': 'ImageObject',
      url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
    },
  },
  potentialAction,
}: WebSiteSchemaProps) {
  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    alternateName,
    url,
    description,
    publisher,
    ...(potentialAction && { potentialAction }),
  };

  return (
    <Script
      id="website-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(webSiteSchema),
      }}
    />
  );
}
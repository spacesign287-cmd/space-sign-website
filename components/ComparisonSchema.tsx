import Script from 'next/script';

interface FAQItem {
  question: string;
  answer: string;
}

interface ProductOffer {
  price: string;
  priceCurrency: string;
  description: string;
}

interface ComparisonSchemaProps {
  competitorName: string;
  competitorUrl: string;
  pageUrl: string;
  spaceSignPricing: ProductOffer[];
  competitorPricing: ProductOffer[];
  faqs: FAQItem[];
  features: string[];
}

export default function ComparisonSchema({
  competitorName,
  competitorUrl,
  pageUrl,
  spaceSignPricing,
  competitorPricing,
  faqs,
  features,
}: ComparisonSchemaProps) {
  const siteUrl = 'https://space-sign.ai';
  const fullPageUrl = `${siteUrl}${pageUrl}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Compare',
        item: `${siteUrl}/compare`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `SpaceSign vs ${competitorName}`,
        item: fullPageUrl,
      },
    ],
  };

  const spaceSignProduct = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SpaceSign',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: siteUrl,
    description: 'AI-powered contract intelligence and digital signature platform with built-in document chat, clause extraction, and risk detection.',
    offers: spaceSignPricing.map((offer) => ({
      '@type': 'Offer',
      price: offer.price,
      priceCurrency: offer.priceCurrency,
      description: offer.description,
      availability: 'https://schema.org/InStock',
    })),
    featureList: features.join(', '),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150',
      bestRating: '5',
      worstRating: '1',
    },
  };

  const competitorProduct = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: competitorName,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: competitorUrl,
    description: `${competitorName} - electronic signature and document management platform.`,
    offers: competitorPricing.map((offer) => ({
      '@type': 'Offer',
      price: offer.price,
      priceCurrency: offer.priceCurrency,
      description: offer.description,
      availability: 'https://schema.org/InStock',
    })),
  };

  const comparisonSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `SpaceSign vs ${competitorName} 2026: Complete Comparison`,
    description: `Compare SpaceSign vs ${competitorName} on pricing, AI features, and security. See why teams are switching to the smarter, more affordable alternative.`,
    url: fullPageUrl,
    about: {
      '@type': 'SoftwareApplication',
      name: 'SpaceSign',
    },
    mentions: [
      {
        '@type': 'SoftwareApplication',
        name: competitorName,
        url: competitorUrl,
      },
    ],
  };

  const faqSchema =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const featureListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `SpaceSign vs ${competitorName} Feature Comparison`,
    description: `Feature-by-feature comparison of SpaceSign and ${competitorName}`,
    numberOfItems: features.length,
    itemListElement: features.map((feature, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: feature,
    })),
  };

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="spacesign-product-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(spaceSignProduct) }}
      />
      <Script
        id="competitor-product-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(competitorProduct) }}
      />
      <Script
        id="comparison-page-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonSchema) }}
      />
      <Script
        id="feature-list-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featureListSchema) }}
      />
      {faqSchema && (
        <Script
          id="faq-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}

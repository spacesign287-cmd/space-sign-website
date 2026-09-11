import Script from 'next/script';

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed?: string;
  id?: string;
}

export default function ServiceSchema({
  name,
  description,
  url,
  serviceType,
  areaServed = 'Worldwide',
  id,
}: ServiceSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    ...(id && { '@id': id }),
    serviceType,
    name,
    description,
    provider: {
      '@id': 'https://space-sign.ai/#organization',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: areaServed,
    },
    url,
  };

  return (
    <Script
      id={id ? `${id.replace(/[^a-z0-9]/gi, '-')}-service-schema` : 'service-schema'}
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

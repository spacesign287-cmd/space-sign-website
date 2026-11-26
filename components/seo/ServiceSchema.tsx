import JsonLd from './JsonLd';
import { SITE } from '@/lib/site';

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
  const schemaId = id || `${url}#service`;

  return (
    <JsonLd
      id={`service-${schemaId.replace(/[^a-z0-9]/gi, '-')}`}
      data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': schemaId,
        serviceType,
        name,
        description,
        provider: { '@id': `${SITE.url}/#organization` },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: areaServed,
        },
        url,
      }}
    />
  );
}

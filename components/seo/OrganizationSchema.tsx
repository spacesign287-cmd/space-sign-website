import Script from 'next/script';

interface ContactPoint {
  contactType: string;
  email?: string;
  telephone?: string;
  areaServed?: string;
  availableLanguage?: string[];
}

interface OrganizationSchemaProps {
  name?: string;
  alternateName?: string;
  url?: string;
  logo?: string;
  description?: string;
  sameAs?: string[];
  contactPoints?: ContactPoint[];
  address?: {
    '@type': 'PostalAddress';
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
}

export default function OrganizationSchema({
  name = 'SpaceSign',
  alternateName = 'Space Sign AI',
  url = 'https://space-sign.ai',
  logo = 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
  description = 'AI-powered contract analysis and electronic signature platform that delivers document chat, risk detection, clause insights, and unlimited signing for SMBs and enterprises.',
  sameAs = [
    'https://x.com/SpaceSign77',
    'https://www.instagram.com/spacesign77/',
    'https://www.youtube.com/@spacesign-u4h',
    'https://www.linkedin.com/company/space-sign-ai/',
    'https://github.com/pmspaceai7-wq/space-sign',
  ],
  contactPoints = [
    {
      contactType: 'sales',
      email: 'info@spaceaiapp.com',
      telephone: '+65 8611 1900',
      areaServed: 'Global',
      availableLanguage: ['en', 'zh', 'ja'],
    },
    {
      contactType: 'customer service',
      email: 'support@spaceaiapp.com',
      areaServed: 'Global',
      availableLanguage: ['en'],
    },
  ],
  address,
}: OrganizationSchemaProps) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://space-sign.ai/#organization',
    name,
    alternateName,
    url,
    logo,
    description,
    sameAs,
    contactPoint: contactPoints.map((cp) => ({
      '@type': 'ContactPoint',
      contactType: cp.contactType,
      ...(cp.email && { email: cp.email }),
      ...(cp.telephone && { telephone: cp.telephone }),
      ...(cp.areaServed && { areaServed: cp.areaServed }),
      ...(cp.availableLanguage && { availableLanguage: cp.availableLanguage }),
    })),
    ...(address && { address }),
  };

  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema),
      }}
    />
  );
}
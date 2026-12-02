'use client';

import { usePathname } from 'next/navigation';

const LABELS: Record<string, string> = {
  'ai-contract-analysis': 'AI Contract Analysis',
  'ai-document-review': 'AI Document Review',
  'electronic-signature-software': 'Electronic Signature Software',
  'digital-signature-online': 'Digital Signature Online',
  'digital-signature-software': 'Digital Signature Software',
  'online-notary-services': 'Online Notary Services',
  'pdf-sign': 'PDF Sign',
  'create-digital-signature': 'Create Digital Signature',
  'esign-pdf': 'eSign PDF',
  'contract-starter-kit': 'Contract Starter Kit',
  'contract-template-library': 'Contract Template Library',
  'request-a-demo': 'Request a Demo',
  'aboutus': 'About Us',
  'case-studies': 'Case Studies',
  'alternatives': 'Alternatives',
  'products': 'Products',
  'industries': 'Industries',
  'tools': 'Tools',
  'vs': 'Comparisons',
  'blog': 'Blog',
  'help': 'Help Center',
  'docs': 'Documentation',
  'tutorials': 'Tutorials',
  'guides': 'Guides',
  'api': 'API Reference',
  'author': 'Author',
  'pricing': 'Pricing',
  'enterprise': 'Enterprise',
  'security': 'Security',
  'trust': 'Trust',
  'compliance': 'Compliance',
  'careers': 'Careers',
  'termspolicy': 'Terms & Policy',
  'cookies': 'Cookies',
  'privacypolicy': 'Privacy Policy',
  'terms': 'Terms',
  'de': 'Deutsch',
  'chinese': 'Chinese',
  'ja-jp': 'Japanese',
};

function toLabel(segment: string): string {
  if (LABELS[segment]) return LABELS[segment];
  return segment
    .split('-')
    .map((w) => (w.length ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');
}

export default function GlobalBreadcrumbSchema() {
  const pathname = usePathname() || '/';
  if (pathname === '/' || pathname === '') return null;

  const segments = pathname.split('/').filter(Boolean);
  const items: { name: string; url: string }[] = [{ name: 'Home', url: 'https://space-sign.ai/' }];
  let acc = '';
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const isLast = i === segments.length - 1;
    items.push({
      name: toLabel(decodeURIComponent(seg)),
      url: isLast ? `https://space-sign.ai${acc}` : `https://space-sign.ai${acc}`,
    });
  });

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `https://space-sign.ai${pathname}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      id="global-breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// app/industries/page.tsx

import type { Metadata } from 'next';
import IndustriesList from '@/components/IndustriesList';
import EnglishWrapper from '@/components/EnglishWrapper';

// SEO Metadata for the page
export const metadata: Metadata = {
  title: 'Industries We Serve',
  description:
    'Discover how Space Sign provides tailored e-signature solutions for every industry, from healthcare to real estate.',
  alternates: {
        canonical: '/industries',
        languages: {
            'en': 'https://space-sign.ai/industries',
            'de': 'https://space-sign.ai/de/industries',
            'ja': 'https://space-sign.ai/ja-jp/industries',
            'zh': 'https://space-sign.ai/chinese/industries',
            'x-default': 'https://space-sign.ai/industries',
        },
    },
};
const industriesItems = [
  {
    name: 'Accounting and Tax',
    href: '/industries/accounting-and-tax',
    slug: 'accounting-and-tax',
    description: 'Save time and support your compliance requirements.',
  },
  {
    name: 'Construction',
    href: '/industries/construction',
    slug: 'construction',
    description: 'Build digital agreement workflows.',
  },
  {
    name: 'Education',
    href: '/industries/education',
    slug: 'education',
    description: 'Speed up paperwork for students and staff.',
  },
//   {
//     name: 'Financial Services',
//     href: '/industries/financial-services',
//     slug: 'financial-services',
//     description: 'Modernize financial services with digital agreements.',
//   },
  {
    name: 'Government',
    href: '/industries/government',
    slug: 'government',
    description: 'Reimagine government experiences.',
  },
  {
    name: 'Healthcare',
    href: '/industries/healthcare',
    slug: 'healthcare',
    description: 'Deliver a seamless patient journey across the care continuum.',
  },
//   {
//     name: 'Human Resources',
//     href: '/industries/human-resources',
//     slug: 'human-resources',
//     description: 'Invest in your people to empower your business.',
//   },
  {
    name: 'Insurance',
    href: '/industries/insurance',
    slug: 'insurance',
    description: 'Transform insurance with digital agreements.',
  },
  {
    name: 'IT/Operations',
    href: '/industries/it-operations',
    slug: 'it-operations',
    description: 'Future-proof your company by investing in your technology.',
  },
  {
    name: 'Legal',
    href: '/industries/legal',
    slug: 'legal',
    description: 'Power your organization with seamless digital agreements.',
  },
  {
    name: 'Life Sciences',
    href: '/industries/life-sciences',
    slug: 'life-sciences',
    description: 'Operate more efficiently while meeting your compliance obligations.',
  },
//   {
//     name: 'Manufacturing',
//     href: '/industries/manufacturing',
//     slug: 'manufacturing',
//     description: 'Digitally transform contracting along the value chain.',
//   },
  {
    name: 'Nonprofit',
    href: '/industries/nonprofit',
    slug: 'nonprofit',
    description: 'Accelerate impact with automated processes.',
  },
  {
    name: 'Procurement',
    href: '/industries/procurement',
    slug: 'procurement',
    description: 'Transform the source-to-pay process.',
  },
  {
    name: 'Real Estate',
    href: '/industries/real-estate',
    slug: 'real-estate',
    description: 'Manage your real estate transactions all in one place.',
  },
//   {
//     name: 'Retail',
//     href: '/industries/retail',
//     slug: 'retail',
//     description: 'Digitally transform the customer experience.',
//   },
//   {
//     name: 'Sales',
//     href: '/industries/sales',
//     slug: 'sales',
//     description: 'Accelerate your sales cycle with digital agreements.',
//   },
  {
    name: 'Transportation',
    href: '/industries/transportation',
    slug: 'transportation',
    description: 'Streamline logistics and operations.',
  },
  {
    name: 'Supply Chains',
    href: '/industries/supply-chains',
    slug: 'supply-chains',
    description: 'Automate supplier, logistics, and vendor agreements.',
  },
  {
    name: 'Infrastructure',
    href: '/industries/infrastructure',
    slug: 'infrastructure',
    description: 'Build and manage infrastructure projects efficiently.',
  },
  {
    name: 'Defense',
    href: '/industries/defense',
    slug: 'defense',
    description: 'Secure and streamline defense operations.',
  },
  {
    name: 'Marine',
    href: '/industries/marine',
    slug: 'marine',
    description: 'Navigate maritime operations with digital solutions.',
  },
  {
    name: 'Ports & Terminals',
    href: '/industries/ports',
    slug: 'ports',
    description: 'Digitize berth, cargo, customs, and terminal agreements.',
  },
  {
    name: 'Oil & Gas',
    href: '/industries/oil-and-gas',
    slug: 'oil-and-gas',
    description: 'Optimize energy sector operations.',
  },
  {
    name: 'Mining & Metals',
    href: '/industries/mining',
    slug: 'mining',
    description: 'Digitize site, safety, and supplier documents across mine operations.',
  },
  {
    name: 'Hospitality',
    href: '/industries/hospitality',
    slug: 'hospitality',
    description: 'Enhance guest experiences with seamless workflows.',
  },
  {
    name: 'Airports, Stations & Shopping Malls',
    href: '/industries/airports-stations-shopping-malls',
    slug: 'airports-stations-shopping-malls',
    description: 'Digitize concession, lease, vendor, and permit agreements.',
  },
  {
    name: 'Warehouse Operations',
    href: '/industries/warehouse-operations',
    slug: 'warehouse-operations',
    description: 'Digitize receiving, supplier, safety, and compliance documents.',
  },
  {
    name: 'Business Processes',
    href: '/industries/business-processes',
    slug: 'business-processes',
    description: 'Automate intake, approvals, AI review, signatures, and audit trails.',
  },
  {
    name: 'Social Processes',
    href: '/industries/social-processes',
    slug: 'social-processes',
    description: 'Digitize consents, program enrollment, and public sector agreements.',
  },
];

export default function IndustriesPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 pt-24 pb-12 md:pt-32 md:pb-20">
          {/* Header */}
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
              <svg className="h-4 w-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span className="text-sm font-semibold text-purple-600">INDUSTRY SOLUTIONS</span>
            </div>
            <h1 className="mb-4 text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              Solutions for{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Every Industry
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Space Sign is built to meet the unique challenges and compliance needs of your
              sector. Discover how we can help you streamline agreements.
            </p>
          </div>

          {/* Pass the simple data prop */}
          <IndustriesList industries={industriesItems} />
        </div>
      </main>
    </EnglishWrapper>
  );
}
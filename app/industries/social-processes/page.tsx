import SocialProcesses from '@/components/SocialProcesses';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Social Process & Public Program Agreements | SpaceSign',
  description:
    'SpaceSign digitizes social processes with AI-assisted consent intake, eligibility review, multi-party eSignatures, and tamper-evident audit trails for social services, nonprofits, and public agencies.',
  alternates: {
    canonical: '/industries/social-processes',
    languages: {
      'en': 'https://space-sign.ai/industries/social-processes',
      'x-default': 'https://space-sign.ai/industries/social-processes',
    },
  },
};

export default function SocialProcessesPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            {
              name: 'Social Processes',
              url: 'https://space-sign.ai/industries/social-processes',
            },
          ]}
        />
        <SocialProcesses />
      </main>
    </EnglishWrapper>
  );
}

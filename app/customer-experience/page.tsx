import CustomerExperience from "@/components/CustomerExperience";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Experience | SpaceSign',
  description: 'Delight customers with personalized signing experiences powered by SpaceSign AI.',
  keywords: 'customer experience, digital signing, esignature, personalized experiences',
  alternates: {
    canonical: '/customer-experience',
    languages: {
      'en': 'https://space-sign.ai/customer-experience',
      'x-default': 'https://space-sign.ai/customer-experience',
    },
  },
};

export default function CustomerExperiencePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <CustomerExperience />
      </main>
    </EnglishWrapper>
  );
}

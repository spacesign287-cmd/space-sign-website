import Procurement from '@/components/Procurement';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Procurement eSignature & AI Contract Management',
  description:
    'SpaceSign eSignature software for procurement teams. Sign vendor contracts, purchase orders, and supplier agreements with AI-powered document review.',
  alternates: {
        canonical: '/industries/procurement',
        languages: {
            'en': 'https://space-sign.ai/industries/procurement',
            'de': 'https://space-sign.ai/de/industries/procurement',
            'ja': 'https://space-sign.ai/ja-jp/industries/procurement',
            'zh': 'https://space-sign.ai/chinese/industries/procurement',
            'x-default': 'https://space-sign.ai/industries/procurement',
        },
    },
};

export default function ProcurementPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Procurement />
      </main>
    </EnglishWrapper>
  );
}
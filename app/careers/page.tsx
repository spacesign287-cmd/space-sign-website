import Careers from "@/components/careers";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'SpaceSign Careers: Join Our AI E-Signature Team',
    description: 'Join Space Sign to build the future of AI-powered e-signature and contract management. Explore open roles in engineering, product, design, and marketing.',
    alternates: {
        canonical: '/careers',
        languages: {
            'en': 'https://space-sign.ai/careers',
            'de': 'https://space-sign.ai/de/careers',
            'ja': 'https://space-sign.ai/ja-jp/careers',
            'zh': 'https://space-sign.ai/chinese/careers',
            'x-default': 'https://space-sign.ai/careers',
        },
    },
};

export default function CareersPage() {
     return (
      <EnglishWrapper>
        <main className="min-h-screen grid-pattern-bg">
          <Careers />
        </main>
      </EnglishWrapper>
    );
}

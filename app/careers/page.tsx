import Careers from "@/components/careers";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Careers | Space Sign',
    description: 'Join the Space Sign team and help shape the future of digital document solutions. Explore our current job openings and career opportunities.',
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

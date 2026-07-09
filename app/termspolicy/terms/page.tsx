
import TermsAndConditions from "@/components/TermsAndConditions";
import EnglishWrapper from '@/components/EnglishWrapper';

import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Terms and Conditions | Space Sign',
  description: 'Read the Terms and Conditions for Space Sign to understand the rules and regulations for using our service.',
  alternates: {
        canonical: '/termspolicy/terms',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/terms',
            'de': 'https://space-sign.ai/de/termspolicy/terms',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/terms',
            'zh': 'https://space-sign.ai/chinese/termspolicy/terms',
            'x-default': 'https://space-sign.ai/termspolicy/terms',
        },
    }
}
export default function TermsPage() {


  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <TermsAndConditions />
      </main>
    </EnglishWrapper>
  );
}

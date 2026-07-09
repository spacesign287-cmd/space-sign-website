
import PrivacyPolicy from "@/components/PrivacyPolicy";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Privacy Policy | Space Sign',
  description: 'Read the Privacy Policy for Space Sign to understand how we collect, use, and protect your information.',
  alternates: {
        canonical: '/termspolicy/privacypolicy',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/privacypolicy',
            'de': 'https://space-sign.ai/de/termspolicy/privacypolicy',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/privacypolicy',
            'zh': 'https://space-sign.ai/chinese/termspolicy/privacypolicy',
            'x-default': 'https://space-sign.ai/termspolicy/privacypolicy',
        },
    }
}
export default function TermsPage() {


  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <PrivacyPolicy />
      </main>
    </EnglishWrapper>
  );
}

import ContractStarterKitThankYou from "@/components/ContractStarterKitThankYou";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Thank You",
  description: "You're on the list! We'll notify you when the Contract Starter Kit launches — gain access to expert-crafted contract templates, clause libraries, and AI-powered drafting tools for your business.",
  alternates: {
        canonical: '/contract-starter-kit/thank-you',
        languages: {
            'en': 'https://space-sign.ai/contract-starter-kit/thank-you',
            'de': 'https://space-sign.ai/de/contract-starter-kit/thank-you',
            'ja': 'https://space-sign.ai/ja-jp/contract-starter-kit/thank-you',
            'zh': 'https://space-sign.ai/chinese/contract-starter-kit/thank-you',
            'x-default': 'https://space-sign.ai/contract-starter-kit/thank-you',
        },
    },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <ContractStarterKitThankYou />
      </main>
    </EnglishWrapper>
  );
}

import ContractStarterKit from "@/components/ContractStarterKit";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Get the Contract Starter Kit — Space Sign",
  description: "Get early access to a free pack of contract templates, NDAs, and agreements to help you get transactions moving faster.",
  keywords: "contract starter kit, free contract templates, legal templates waitlist, agreement templates",
  openGraph: {
    title: "Get the Contract Starter Kit — Space Sign",
    description: "Get early access to a free pack of contract templates, NDAs, and agreements.",
    type: "article",
    url: "/contract-starter-kit",
  },
  alternates: {
        canonical: '/contract-starter-kit',
        languages: {
            'en': 'https://space-sign.ai/contract-starter-kit',
            'de': 'https://space-sign.ai/de/contract-starter-kit',
            'ja': 'https://space-sign.ai/ja-jp/contract-starter-kit',
            'zh': 'https://space-sign.ai/chinese/contract-starter-kit',
            'x-default': 'https://space-sign.ai/contract-starter-kit',
        },
    },
};

export default function ContractStarterKitPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <ContractStarterKit />
      </main>
    </EnglishWrapper>
  );
}

import ContractStarterKitThankYou from "@/components/ContractStarterKitThankYou";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Thank You",
  description: "You're on the list! We'll notify you when the Contract Starter Kit launches — gain access to expert-crafted contract templates, clause libraries, and AI-powered drafting tools for your business.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: '/contract-starter-kit/thank-you',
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

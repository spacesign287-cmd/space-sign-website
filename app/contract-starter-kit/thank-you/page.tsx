import ContractStarterKitThankYou from "@/components/ContractStarterKitThankYou";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Thank You — Space Sign",
  description: "Thank you for joining the Contract Starter Kit waitlist.",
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

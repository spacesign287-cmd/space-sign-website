
import Government from '@/components/government';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Government | SpaceSign',
  description:
    "Empower governance with SpaceSign's AI-powered document signing. Automate approvals, ensure compliance, and enhance transparency across departments.",
  alternates: {
    canonical: '/industries/government',
  },
};

export default function GovernmentPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Government />
      </main>
    </EnglishWrapper>
  );
}

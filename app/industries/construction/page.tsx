import Construction from '@/components/ConstructionSection';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Construction Contract Signing | SpaceSign',
  description:
    'SPACESIGN is the AI-powered agreement platform for the AEC industry—digitizing contracts, speeding approvals, and ensuring compliance from bid to closeout.',
  alternates: {
    canonical: '/industries/construction',
  },
};

export default function ConstructionPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Construction />
      </main>
    </EnglishWrapper>
  );
}

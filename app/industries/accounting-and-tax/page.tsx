
import AccountingTax from '@/components/AccountingTaxSection';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting and Tax eSignature | SpaceSign',
  description:
    'Streamline accounting and tax workflows with SpaceSign. Send, sign, and manage documents securely with AI-powered automation, analytics, and full compliance.',
  alternates: {
    canonical: '/industries/accounting-and-tax',
  },
};

export default function AccountingTaxPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <AccountingTax/>
      </main>
    </EnglishWrapper>
  );
}

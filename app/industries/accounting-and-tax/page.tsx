
import AccountingTax from '@/components/AccountingTaxSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI eSignature for Accounting & Tax Professionals | SpaceSign',
  description:
    'Streamline accounting and tax workflows with SpaceSign. Send, sign, and manage documents securely with AI-powered automation, analytics, and full compliance.',
  alternates: {
    canonical: '/industries/accounting-and-tax',
  },
};

export default function AccountingTaxPage() {
  return (
    <main className="min-h-screen bg-white">
      <AccountingTax/>
    </main>
  );
}

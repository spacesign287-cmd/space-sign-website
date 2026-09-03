
import AccountingTax from '@/components/AccountingTaxSection';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting & Tax eSignature & Document Signing',
  description:
    'SpaceSign eSignature software for accounting and tax firms. Sign client engagement letters, tax returns, and compliance documents digitally.',
  alternates: {
        canonical: '/industries/accounting-and-tax',
        languages: {
            'en': 'https://space-sign.ai/industries/accounting-and-tax',
            'de': 'https://space-sign.ai/de/industries/accounting-and-tax',
            'ja': 'https://space-sign.ai/ja-jp/industries/accounting-and-tax',
            'zh': 'https://space-sign.ai/chinese/industries/accounting-and-tax',
            'x-default': 'https://space-sign.ai/industries/accounting-and-tax',
        },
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

import AccountingTax from '@/components/chinese/AccountingTaxSection';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/accounting-and-tax',
        languages: {
            'en': 'https://space-sign.ai/industries/accounting-and-tax',
            'de': 'https://space-sign.ai/de/industries/accounting-and-tax',
            'ja': 'https://space-sign.ai/ja-jp/industries/accounting-and-tax',
            'zh': 'https://space-sign.ai/chinese/industries/accounting-and-tax',
            'x-default': 'https://space-sign.ai/industries/accounting-and-tax',
        },
    },
    title: '会計・税務のコンプライアンスを効率化 | SpaceSign',
    description: '会計事務所・税務専門家向けの電子署名ソリューション。クライアント文書、確定申告、契約を効率的に管理。',
};

export default function JapaneseAccountingPage() {
    return <AccountingTax />;
}

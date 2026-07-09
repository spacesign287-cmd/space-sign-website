import AccountingTax from '@/components/german/AccountingTaxSection';

export const metadata = {
    alternates: {
        canonical: '/de/industries/accounting-and-tax',
        languages: {
            'en': 'https://space-sign.ai/industries/accounting-and-tax',
            'de': 'https://space-sign.ai/de/industries/accounting-and-tax',
            'ja': 'https://space-sign.ai/ja-jp/industries/accounting-and-tax',
            'zh': 'https://space-sign.ai/chinese/industries/accounting-and-tax',
            'x-default': 'https://space-sign.ai/industries/accounting-and-tax',
        },
    },
    title: 'Buchhaltung & Steuern | Space Sign',
    description: 'E-Signatur-Lösungen für Buchhaltungs- und Steuerfachleute. Mandantendokumente, Steuererklärungen und Verträge effizient verwalten.',
};

export default function GermanAccountingPage() {
    return <AccountingTax />;
}

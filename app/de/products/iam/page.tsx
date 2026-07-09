import IntelligentAgreementManagement from '@/components/german/intelligentAgreementManagement';

export const metadata = {
    alternates: {
        canonical: '/de/products/iam',
        languages: {
            'en': 'https://space-sign.ai/products/iam',
            'de': 'https://space-sign.ai/de/products/iam',
            'ja': 'https://space-sign.ai/ja-jp/products/iam',
            'zh': 'https://space-sign.ai/chinese/products/iam',
            'x-default': 'https://space-sign.ai/products/iam',
        },
    },
    title: 'Intelligentes Vertragsmanagement | Space Sign',
    description: 'KI-gestützte Vertragsverwaltung zur Optimierung Ihrer Dokumenten-Workflows. Automatische Erinnerungen, Status-Tracking und Analytics.',
};

export default function GermanIAMPage() {
    return <IntelligentAgreementManagement />;
}

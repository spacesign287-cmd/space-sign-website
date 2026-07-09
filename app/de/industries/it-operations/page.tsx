import ITOperations from '@/components/german/ITOperations';

export const metadata = {
    alternates: {
        canonical: '/de/industries/it-operations',
        languages: {
            'en': 'https://space-sign.ai/industries/it-operations',
            'de': 'https://space-sign.ai/de/industries/it-operations',
            'ja': 'https://space-sign.ai/ja-jp/industries/it-operations',
            'zh': 'https://space-sign.ai/chinese/industries/it-operations',
            'x-default': 'https://space-sign.ai/industries/it-operations',
        },
    },
    title: 'IT/Betrieb | Space Sign',
    description: 'E-Signatur-Lösungen für IT-Abteilungen. Lieferantenverträge, Servicevereinbarungen und IT-Richtliniendokumente optimieren.',
};

export default function GermanITOperationsPage() {
    return <ITOperations />;
}

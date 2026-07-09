import Transportation from '@/components/german/Transportation';

export const metadata = {
    alternates: {
        canonical: '/de/industries/transportation',
        languages: {
            'en': 'https://space-sign.ai/industries/transportation',
            'de': 'https://space-sign.ai/de/industries/transportation',
            'ja': 'https://space-sign.ai/ja-jp/industries/transportation',
            'zh': 'https://space-sign.ai/chinese/industries/transportation',
            'x-default': 'https://space-sign.ai/industries/transportation',
        },
    },
    title: 'Transport | Space Sign',
    description: 'E-Signatur-Lösungen für die Transportbranche. Frachtdokumente, Fahrerverträge und Logistikvereinbarungen optimieren.',
};

export default function GermanTransportationPage() {
    return <Transportation />;
}

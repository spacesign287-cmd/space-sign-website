import RealEstate from '@/components/german/RealEstate';

export const metadata = {
    alternates: {
        canonical: '/de/industries/real-estate',
        languages: {
            'en': 'https://space-sign.ai/industries/real-estate',
            'de': 'https://space-sign.ai/de/industries/real-estate',
            'ja': 'https://space-sign.ai/ja-jp/industries/real-estate',
            'zh': 'https://space-sign.ai/chinese/industries/real-estate',
            'x-default': 'https://space-sign.ai/industries/real-estate',
        },
    },
    title: 'Immobilien | Space Sign',
    description: 'E-Signatur-Lösungen für Immobilienprofis. Mietverträge, Kaufverträge und Immobilientransaktionen digital abwickeln.',
};

export default function GermanRealEstatePage() {
    return <RealEstate />;
}

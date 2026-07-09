import Insurance from '@/components/german/Insurance';

export const metadata = {
    alternates: {
        canonical: '/de/industries/insurance',
        languages: {
            'en': 'https://space-sign.ai/industries/insurance',
            'de': 'https://space-sign.ai/de/industries/insurance',
            'ja': 'https://space-sign.ai/ja-jp/industries/insurance',
            'zh': 'https://space-sign.ai/chinese/industries/insurance',
            'x-default': 'https://space-sign.ai/industries/insurance',
        },
    },
    title: 'Versicherung | Space Sign',
    description: 'E-Signatur-Lösungen für Versicherungsunternehmen. Policen, Ansprüche und Kundenvereinbarungen digital verwalten.',
};

export default function GermanInsurancePage() {
    return <Insurance />;
}

import Marine from '@/components/german/Marine';

export const metadata = {
    alternates: {
        canonical: '/de/industries/marine',
        languages: {
            'en': 'https://space-sign.ai/industries/marine',
            'de': 'https://space-sign.ai/de/industries/marine',
            'ja': 'https://space-sign.ai/ja-jp/industries/marine',
            'zh': 'https://space-sign.ai/chinese/industries/marine',
            'x-default': 'https://space-sign.ai/industries/marine',
        },
    },
    title: 'Marine | Space Sign',
    description: 'E-Signatur-Lösungen für die maritime Industrie. Schiffsdokumente, Frachtverträge und maritime Vereinbarungen optimieren.',
};

export default function GermanMarinePage() {
    return <Marine />;
}

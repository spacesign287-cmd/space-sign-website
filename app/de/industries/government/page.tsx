import Government from '@/components/german/government';

export const metadata = {
    alternates: {
        canonical: '/de/industries/government',
        languages: {
            'en': 'https://space-sign.ai/industries/government',
            'de': 'https://space-sign.ai/de/industries/government',
            'ja': 'https://space-sign.ai/ja-jp/industries/government',
            'zh': 'https://space-sign.ai/chinese/industries/government',
            'x-default': 'https://space-sign.ai/industries/government',
        },
    },
    title: 'Regierung | Space Sign',
    description: 'Sichere E-Signatur-Lösungen für Regierungsbehörden. Bürgerdienste modernisieren mit konformen digitalen Signaturen.',
};

export default function GermanGovernmentPage() {
    return <Government />;
}

import Defense from '@/components/german/Defense';

export const metadata = {
    alternates: {
        canonical: '/de/industries/defense',
        languages: {
            'en': 'https://space-sign.ai/industries/defense',
            'de': 'https://space-sign.ai/de/industries/defense',
            'ja': 'https://space-sign.ai/ja-jp/industries/defense',
            'zh': 'https://space-sign.ai/chinese/industries/defense',
            'x-default': 'https://space-sign.ai/industries/defense',
        },
    },
    title: 'Verteidigung | Space Sign',
    description: 'Sichere E-Signatur-Lösungen für die Verteidigungsindustrie. Klassifizierte Dokumente und Verträge mit höchster Sicherheit verwalten.',
};

export default function GermanDefensePage() {
    return <Defense />;
}

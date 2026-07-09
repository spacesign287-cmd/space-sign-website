import Legal from '@/components/german/Legal';

export const metadata = {
    alternates: {
        canonical: '/de/industries/legal',
        languages: {
            'en': 'https://space-sign.ai/industries/legal',
            'de': 'https://space-sign.ai/de/industries/legal',
            'ja': 'https://space-sign.ai/ja-jp/industries/legal',
            'zh': 'https://space-sign.ai/chinese/industries/legal',
            'x-default': 'https://space-sign.ai/industries/legal',
        },
    },
    title: 'Rechtswesen | Space Sign',
    description: 'E-Signatur-Lösungen für Anwaltskanzleien und Rechtsabteilungen. Mandantenvereinbarungen, Verträge und Rechtsdokumente effizient verwalten.',
};

export default function GermanLegalPage() {
    return <Legal />;
}

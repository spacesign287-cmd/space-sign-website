import Construction from '@/components/german/ConstructionSection';

export const metadata = {
    alternates: {
        canonical: '/de/industries/construction',
        languages: {
            'en': 'https://space-sign.ai/industries/construction',
            'de': 'https://space-sign.ai/de/industries/construction',
            'ja': 'https://space-sign.ai/ja-jp/industries/construction',
            'zh': 'https://space-sign.ai/chinese/industries/construction',
            'x-default': 'https://space-sign.ai/industries/construction',
        },
    },
    title: 'Bauwesen | Space Sign',
    description: 'Digitale Vertragslösungen für die Baubranche. Änderungsaufträge, Subunternehmerverträge und Sicherheitsdokumente mit Space Sign optimieren.',
};

export default function GermanConstructionPage() {
    return <Construction />;
}

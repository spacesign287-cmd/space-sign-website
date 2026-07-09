import LifeScience from '@/components/german/LifeScience';

export const metadata = {
    alternates: {
        canonical: '/de/industries/life-sciences',
        languages: {
            'en': 'https://space-sign.ai/industries/life-sciences',
            'de': 'https://space-sign.ai/de/industries/life-sciences',
            'ja': 'https://space-sign.ai/ja-jp/industries/life-sciences',
            'zh': 'https://space-sign.ai/chinese/industries/life-sciences',
            'x-default': 'https://space-sign.ai/industries/life-sciences',
        },
    },
    title: 'Life Sciences | Space Sign',
    description: 'E-Signatur-Lösungen für Pharma und Biotech. Klinische Studiendokumente und regulatorische Einreichungen optimieren.',
};

export default function GermanLifeSciencesPage() {
    return <LifeScience />;
}

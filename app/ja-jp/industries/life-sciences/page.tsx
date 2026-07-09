import LifeScience from '@/components/chinese/LifeScience';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/life-sciences',
        languages: {
            'en': 'https://space-sign.ai/industries/life-sciences',
            'de': 'https://space-sign.ai/de/industries/life-sciences',
            'ja': 'https://space-sign.ai/ja-jp/industries/life-sciences',
            'zh': 'https://space-sign.ai/chinese/industries/life-sciences',
            'x-default': 'https://space-sign.ai/industries/life-sciences',
        },
    },
    title: 'ライフサイエンスのコンプライアンスを実現 | SpaceSign',
    description: '製薬・バイオテクノロジー企業向けの電子署名ソリューション。臨床試験文書、規制提出物を効率化。',
};

export default function JapaneseLifeSciencesPage() {
    return <LifeScience />;
}


import Healthcare from '@/components/chinese/Healthcare';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/healthcare',
        languages: {
            'en': 'https://space-sign.ai/industries/healthcare',
            'de': 'https://space-sign.ai/de/industries/healthcare',
            'ja': 'https://space-sign.ai/ja-jp/industries/healthcare',
            'zh': 'https://space-sign.ai/chinese/industries/healthcare',
            'x-default': 'https://space-sign.ai/industries/healthcare',
        },
    },
    title: '患者ケアを医療全体で変革 | SpaceSign',
    description: 'SpaceSignで患者を優先し、持続可能な成長を実現。AI駆動分析、スマートワークフロー、API、シームレスな統合でEHRの効率を最大化し、調整を強化し、アクセスを拡大。',
};

export default function JapaneseHealthcarePage() {
    return <Healthcare />;
}

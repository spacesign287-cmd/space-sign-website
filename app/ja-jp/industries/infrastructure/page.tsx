import Infrastructure from '@/components/chinese/Infrastructure';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/infrastructure',
        languages: {
            'en': 'https://space-sign.ai/industries/infrastructure',
            'de': 'https://space-sign.ai/de/industries/infrastructure',
            'ja': 'https://space-sign.ai/ja-jp/industries/infrastructure',
            'zh': 'https://space-sign.ai/chinese/industries/infrastructure',
            'x-default': 'https://space-sign.ai/industries/infrastructure',
        },
    },
    title: 'インフラプロジェクトを効率管理 | SpaceSign',
    description: 'インフラ・公共事業向けの電子署名ソリューション。プロジェクト契約、許可証、承認ワークフローを効率化。',
};

export default function JapaneseInfrastructurePage() {
    return <Infrastructure />;
}

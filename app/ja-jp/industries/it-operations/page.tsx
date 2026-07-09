import ITOperations from '@/components/chinese/ITOperations';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/it-operations',
        languages: {
            'en': 'https://space-sign.ai/industries/it-operations',
            'de': 'https://space-sign.ai/de/industries/it-operations',
            'ja': 'https://space-sign.ai/ja-jp/industries/it-operations',
            'zh': 'https://space-sign.ai/chinese/industries/it-operations',
            'x-default': 'https://space-sign.ai/industries/it-operations',
        },
    },
    title: 'IT運用を未来に備える | SpaceSign',
    description: 'IT部門向けの電子署名ソリューション。ベンダー契約、サービス契約、ITポリシー文書を効率化。',
};

export default function JapaneseITOperationsPage() {
    return <ITOperations />;
}

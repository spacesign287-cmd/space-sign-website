import Defense from '@/components/chinese/Defense';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/defense',
        languages: {
            'en': 'https://space-sign.ai/industries/defense',
            'de': 'https://space-sign.ai/de/industries/defense',
            'ja': 'https://space-sign.ai/ja-jp/industries/defense',
            'zh': 'https://space-sign.ai/chinese/industries/defense',
            'x-default': 'https://space-sign.ai/industries/defense',
        },
    },
    title: '防衛業務を安全に効率化 | SpaceSign',
    description: '防衛・軍事向けのセキュアな電子署名ソリューション。機密文書、契約、承認ワークフローを安全に管理。',
};

export default function JapaneseDefensePage() {
    return <Defense />;
}

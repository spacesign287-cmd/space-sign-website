import Government from '@/components/chinese/government';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/government',
        languages: {
            'en': 'https://space-sign.ai/industries/government',
            'de': 'https://space-sign.ai/de/industries/government',
            'ja': 'https://space-sign.ai/ja-jp/industries/government',
            'zh': 'https://space-sign.ai/chinese/industries/government',
            'x-default': 'https://space-sign.ai/industries/government',
        },
    },
    title: '政府機関の体験を再構築 | SpaceSign',
    description: '政府機関向けのセキュアな電子署名プラットフォーム。市民サービス、許可証、承認ワークフローを効率化。',
};

export default function JapaneseGovernmentPage() {
    return <Government />;
}

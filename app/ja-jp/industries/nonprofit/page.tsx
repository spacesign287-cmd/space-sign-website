import Nonprofit from '@/components/chinese/Nonprofit';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/nonprofit',
        languages: {
            'en': 'https://space-sign.ai/industries/nonprofit',
            'de': 'https://space-sign.ai/de/industries/nonprofit',
            'ja': 'https://space-sign.ai/ja-jp/industries/nonprofit',
            'zh': 'https://space-sign.ai/chinese/industries/nonprofit',
            'x-default': 'https://space-sign.ai/industries/nonprofit',
        },
    },
    title: '非営利団体のインパクトを加速 | SpaceSign',
    description: 'NPO・非営利団体向けの電子署名ソリューション。寄付契約、ボランティア契約、助成金申請を効率化。',
};

export default function JapaneseNonprofitPage() {
    return <Nonprofit />;
}

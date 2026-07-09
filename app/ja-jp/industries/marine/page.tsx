import Marine from '@/components/chinese/Marine';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/marine',
        languages: {
            'en': 'https://space-sign.ai/industries/marine',
            'de': 'https://space-sign.ai/de/industries/marine',
            'ja': 'https://space-sign.ai/ja-jp/industries/marine',
            'zh': 'https://space-sign.ai/chinese/industries/marine',
            'x-default': 'https://space-sign.ai/industries/marine',
        },
    },
    title: '海事業務をデジタルでナビゲート | SpaceSign',
    description: '海運・海事業界向けの電子署名ソリューション。船舶契約、積荷証券、乗組員文書を効率化。',
};

export default function JapaneseMarinePage() {
    return <Marine />;
}

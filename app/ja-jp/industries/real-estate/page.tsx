import RealEstate from '@/components/chinese/RealEstate';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/real-estate',
        languages: {
            'en': 'https://space-sign.ai/industries/real-estate',
            'de': 'https://space-sign.ai/de/industries/real-estate',
            'ja': 'https://space-sign.ai/ja-jp/industries/real-estate',
            'zh': 'https://space-sign.ai/chinese/industries/real-estate',
            'x-default': 'https://space-sign.ai/industries/real-estate',
        },
    },
    title: '不動産取引を一元管理 | SpaceSign',
    description: '不動産業界向けの電子署名ソリューション。リース契約、売買契約、検査書類を効率化。',
};

export default function JapaneseRealEstatePage() {
    return <RealEstate />;
}

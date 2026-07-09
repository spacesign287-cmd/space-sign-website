import Insurance from '@/components/chinese/Insurance';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/insurance',
        languages: {
            'en': 'https://space-sign.ai/industries/insurance',
            'de': 'https://space-sign.ai/de/industries/insurance',
            'ja': 'https://space-sign.ai/ja-jp/industries/insurance',
            'zh': 'https://space-sign.ai/chinese/industries/insurance',
            'x-default': 'https://space-sign.ai/industries/insurance',
        },
    },
    title: '保険業界をデジタル契約で変革 | SpaceSign',
    description: '保険会社向けの電子署名ソリューション。保険申込書、請求書類、代理店契約を効率化。',
};

export default function JapaneseInsurancePage() {
    return <Insurance />;
}

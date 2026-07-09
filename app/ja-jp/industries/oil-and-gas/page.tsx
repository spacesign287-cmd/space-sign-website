import OilandGas from '@/components/chinese/OilandGas';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/oil-and-gas',
        languages: {
            'en': 'https://space-sign.ai/industries/oil-and-gas',
            'de': 'https://space-sign.ai/de/industries/oil-and-gas',
            'ja': 'https://space-sign.ai/ja-jp/industries/oil-and-gas',
            'zh': 'https://space-sign.ai/chinese/industries/oil-and-gas',
            'x-default': 'https://space-sign.ai/industries/oil-and-gas',
        },
    },
    title: 'エネルギー業界の業務を最適化 | SpaceSign',
    description: '石油・ガス業界向けの電子署名ソリューション。リース契約、安全文書、サプライヤー契約を効率化。',
};

export default function JapaneseOilAndGasPage() {
    return <OilandGas />;
}


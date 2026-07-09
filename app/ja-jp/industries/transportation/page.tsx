import Transportation from '@/components/chinese/Transportation';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/transportation',
        languages: {
            'en': 'https://space-sign.ai/industries/transportation',
            'de': 'https://space-sign.ai/de/industries/transportation',
            'ja': 'https://space-sign.ai/ja-jp/industries/transportation',
            'zh': 'https://space-sign.ai/chinese/industries/transportation',
            'x-default': 'https://space-sign.ai/industries/transportation',
        },
    },
    title: '物流・運輸を簡素化 | SpaceSign',
    description: '運輸・物流業界向けの電子署名ソリューション。運送契約、配送確認、コンプライアンス文書を効率化。',
};

export default function JapaneseTransportationPage() {
    return <Transportation />;
}

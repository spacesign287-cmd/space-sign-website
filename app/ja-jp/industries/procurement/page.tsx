import Procurement from '@/components/chinese/Procurement';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/procurement',
        languages: {
            'en': 'https://space-sign.ai/industries/procurement',
            'de': 'https://space-sign.ai/de/industries/procurement',
            'ja': 'https://space-sign.ai/ja-jp/industries/procurement',
            'zh': 'https://space-sign.ai/chinese/industries/procurement',
            'x-default': 'https://space-sign.ai/industries/procurement',
        },
    },
    title: '調達プロセスを変革 | SpaceSign',
    description: '調達部門向けの電子署名ソリューション。発注書、サプライヤー契約、入札書類を効率化。',
};

export default function JapaneseProcurementPage() {
    return <Procurement />;
}

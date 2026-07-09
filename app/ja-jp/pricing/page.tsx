import type { Metadata } from 'next';
import JapanesePricing from '@/components/japanese/PricingSection';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/pricing',
        languages: {
            'en': 'https://space-sign.ai/pricing',
            'de': 'https://space-sign.ai/de/pricing',
            'ja': 'https://space-sign.ai/ja-jp/pricing',
            'zh': 'https://space-sign.ai/chinese/pricing',
            'x-default': 'https://space-sign.ai/pricing',
        },
    },
    title: '料金プラン | Space Sign',
    description: 'Space Signの柔軟な料金プランをご覧ください。個人から大企業まで、ビジネスに合わせた電子署名ソリューションを提供します。',
    keywords: '電子署名 料金, Space Sign 価格, 電子契約 コスト, デジタル署名 プラン',
    };

export default function JapanesePricingPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <JapanesePricing />
        </main>
    );
}

import type { Metadata } from 'next';
import JapanesePricing from '@/components/japanese/PricingSection';

export const metadata: Metadata = {
    title: '料金プラン | Space Sign',
    description: 'Space Signの柔軟な料金プランをご覧ください。個人から大企業まで、ビジネスに合わせた電子署名ソリューションを提供します。',
    keywords: '電子署名 料金, Space Sign 価格, 電子契約 コスト, デジタル署名 プラン',
    alternates: {
        canonical: '/ja-jp/pricing',
    },
};

export default function JapanesePricingPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <JapanesePricing />
        </main>
    );
}

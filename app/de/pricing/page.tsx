import PricingSection from '@/components/german/PricingSection';

export const metadata = {
    alternates: {
        canonical: '/de/pricing',
        languages: {
            'en': 'https://space-sign.ai/pricing',
            'de': 'https://space-sign.ai/de/pricing',
            'ja': 'https://space-sign.ai/ja-jp/pricing',
            'zh': 'https://space-sign.ai/chinese/pricing',
            'x-default': 'https://space-sign.ai/pricing',
        },
    },
    title: 'Preise | Space Sign',
    description: 'Entdecken Sie transparente Preispläne für Space Sign. Von kostenlosen Plänen für Einzelpersonen bis hin zu Enterprise-Lösungen für große Organisationen.',
};

export default function GermanPricingPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            <PricingSection />
        </main>
    );
}

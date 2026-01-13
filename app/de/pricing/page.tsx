import PricingSection from '@/components/german/PricingSection';

export const metadata = {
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

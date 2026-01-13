import DemoRequestForm from '@/components/chinese/DemoRequestForm';

export const metadata = {
    title: 'Demo anfordern | Space Sign',
    description: 'Fordern Sie eine personalisierte Demo der Space Sign E-Signatur-Plattform an. Erfahren Sie, wie KI-gestützte Signaturen Ihre Dokumenten-Workflows optimieren können.',
};

export default function GermanDemoRequestPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            <DemoRequestForm />
        </main>
    );
}

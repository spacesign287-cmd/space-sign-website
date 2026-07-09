import DemoRequestForm from '@/components/german/DemoRequestForm';

export const metadata = {
    alternates: {
        canonical: '/de/request-a-demo',
        languages: {
            'en': 'https://space-sign.ai/request-a-demo',
            'de': 'https://space-sign.ai/de/request-a-demo',
            'ja': 'https://space-sign.ai/ja-jp/request-a-demo',
            'zh': 'https://space-sign.ai/chinese/request-a-demo',
            'x-default': 'https://space-sign.ai/request-a-demo',
        },
    },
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

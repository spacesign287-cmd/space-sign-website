import PrivacyPolicy from '@/components/german/PrivacyPolicy';

export const metadata = {
    alternates: {
        canonical: '/de/termspolicy/privacypolicy',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/privacypolicy',
            'de': 'https://space-sign.ai/de/termspolicy/privacypolicy',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/privacypolicy',
            'zh': 'https://space-sign.ai/chinese/termspolicy/privacypolicy',
            'x-default': 'https://space-sign.ai/termspolicy/privacypolicy',
        },
    },
    title: 'Datenschutzerklärung | Space Sign',
    description: 'Lesen Sie die Datenschutzerklärung für die Space Sign E-Signatur-Plattform. DSGVO-konform.',
};

export default function GermanPrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-white">
            <PrivacyPolicy />
        </main>
    );
}

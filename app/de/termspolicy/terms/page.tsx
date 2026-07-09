import TermsAndConditions from '@/components/german/TermsAndConditions';

export const metadata = {
    alternates: {
        canonical: '/de/termspolicy/terms',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/terms',
            'de': 'https://space-sign.ai/de/termspolicy/terms',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/terms',
            'zh': 'https://space-sign.ai/chinese/termspolicy/terms',
            'x-default': 'https://space-sign.ai/termspolicy/terms',
        },
    },
    title: 'Nutzungsbedingungen | Space Sign',
    description: 'Lesen Sie die Nutzungsbedingungen für die Space Sign E-Signatur-Plattform.',
};

export default function GermanTermsPage() {
    return (
        <main className="min-h-screen bg-white">
            <TermsAndConditions />
        </main>
    );
}

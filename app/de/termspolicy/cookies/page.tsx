import CookiesPolicy from '@/components/german/cookies';

export const metadata = {
    alternates: {
        canonical: '/de/termspolicy/cookies',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/cookies',
            'de': 'https://space-sign.ai/de/termspolicy/cookies',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/cookies',
            'zh': 'https://space-sign.ai/chinese/termspolicy/cookies',
            'x-default': 'https://space-sign.ai/termspolicy/cookies',
        },
    },
    title: 'Cookie-Richtlinie | Space Sign',
    description: 'Erfahren Sie, wie Space Sign Cookies verwendet und wie Sie Ihre Einstellungen verwalten können.',
};

export default function GermanCookiesPage() {
    return (
        <main className="min-h-screen bg-white">
            <CookiesPolicy />
        </main>
    );
}
